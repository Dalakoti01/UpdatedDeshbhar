import { create } from 'zustand';
import { JobsService } from '../services/jobsService';
import { type JobRow } from '../lib/supabase';
import { mockJobs } from '../data/mockData';

// Convert Supabase JobRow to our Job type
const convertJobRowToJob = (jobRow: JobRow) => ({
  id: jobRow.id.toString(),
  title: jobRow.title,
  organization: 'Government Organization', // Default since not in DB
  location: 'All India', // Default since not in DB
  lastDate: jobRow.date,
  category: jobRow.category,
  eligibility: 'As per notification', // Default since not in DB
  description: jobRow.description || '',
  applyLink: jobRow.link || '#',
  postedDate: jobRow.date,
  isNew: isJobNew(jobRow.date),
  tags: [jobRow.category], // Default tags
});

// Check if job is new (posted within last 7 days)
const isJobNew = (dateString: string): boolean => {
  const jobDate = new Date(dateString);
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  return jobDate >= sevenDaysAgo;
};

export type Job = {
  id: string;
  title: string;
  organization: string;
  location: string;
  lastDate: string;
  category: string;
  eligibility: string;
  description: string;
  applyLink: string;
  postedDate: string;
  isNew: boolean;
  tags: string[];
  // Optional enhanced fields from sarkariresult.com.cm format
  totalPosts?: number;
  applyStartDate?: string;
  examDate?: string;
  admitCardDate?: string;
  applicationFee?: {
    general?: string;
    scSt?: string;
    female?: string;
    paymentMode?: string[];
  };
  ageLimit?: {
    min?: string;
    max?: string;
    asOn?: string;
  };
  vacancyDetails?: Array<{
    postName: string;
    noOfPosts: number;
    eligibility?: string;
  }>;
  modeOfSelection?: string[];
  officialNotificationLink?: string;
  officialWebsite?: string;
  advtNo?: string;
};

interface JobsState {
  jobs: Job[];
  filteredJobs: Job[];
  loading: boolean;
  error: string | null;
  useSupabase: boolean;
  fetchJobs: () => Promise<void>;
  filterJobs: (criteria: Partial<Job>) => void;
  searchJobs: (query: string) => void;
  getPersonalizedJobs: (
    age?: number,
    education?: string,
    gender?: string,
    region?: string
  ) => Job[];
  toggleDataSource: () => void;
}

export const useJobsStore = create<JobsState>((set, get) => ({
  jobs: [],
  filteredJobs: [],
  loading: false,
  error: null,
  useSupabase: true, // Default to using Supabase
  
  fetchJobs: async () => {
    set({ loading: true, error: null });
    try {
      const { useSupabase } = get();
      
      if (useSupabase) {
        // Try to fetch from Supabase
        try {
          const jobRows = await JobsService.fetchJobs();
          const jobs = jobRows.map(convertJobRowToJob);
          
          set({ 
            jobs, 
            filteredJobs: jobs, 
            loading: false,
            error: null
          });
          return;
        } catch (supabaseError) {
          console.warn('Supabase fetch failed, falling back to mock data:', supabaseError);
          // Fall back to mock data if Supabase fails
        }
      }
      
      // Use mock data as fallback
      set({ 
        jobs: mockJobs, 
        filteredJobs: mockJobs, 
        loading: false,
        error: null
      });
    } catch (error) {
      console.error('Failed to load jobs:', error);
      set({ 
        error: 'Failed to load jobs. Please try again later.',
        loading: false,
        jobs: mockJobs, // Fallback to mock data
        filteredJobs: mockJobs
      });
    }
  },
  
  filterJobs: (criteria) => {
    const { jobs } = get();
    let filtered = [...jobs];
    
    if (criteria.category) {
      filtered = filtered.filter(job => 
        job.category.toLowerCase() === criteria.category?.toLowerCase()
      );
    }
    
    if (criteria.location) {
      filtered = filtered.filter(job => 
        job.location.toLowerCase().includes(criteria.location?.toLowerCase() || '')
      );
    }
    
    set({ filteredJobs: filtered });
  },
  
  searchJobs: async (query) => {
    const { useSupabase } = get();
    set({ loading: true, error: null });
    
    try {
      if (useSupabase && query.trim()) {
        // Try to search in Supabase
        try {
          const jobRows = await JobsService.searchJobs(query);
          const jobs = jobRows.map(convertJobRowToJob);
          set({ 
            filteredJobs: jobs, 
            loading: false 
          });
          return;
        } catch (supabaseError) {
          console.warn('Supabase search failed, falling back to local search:', supabaseError);
        }
      }
      
      // Fallback to local search
      const { jobs } = get();
      if (!query.trim()) {
        set({ filteredJobs: jobs, loading: false });
        return;
      }
      
      const lowercaseQuery = query.toLowerCase();
      const filtered = jobs.filter(job => 
        job.title.toLowerCase().includes(lowercaseQuery) || 
        job.organization.toLowerCase().includes(lowercaseQuery) ||
        job.description.toLowerCase().includes(lowercaseQuery) ||
        job.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
      );
      
      set({ filteredJobs: filtered, loading: false });
    } catch (error) {
      console.error('Search failed:', error);
      set({ 
        error: 'Search failed. Please try again.',
        loading: false 
      });
    }
  },
  
  getPersonalizedJobs: (age, education, gender, region) => {
    const { jobs } = get();
    
    let personalizedJobs = [...jobs];
    
    if (education) {
      personalizedJobs.sort((a, b) => {
        const aMatch = a.eligibility.toLowerCase().includes(education.toLowerCase());
        const bMatch = b.eligibility.toLowerCase().includes(education.toLowerCase());
        
        if (aMatch && !bMatch) return -1;
        if (!aMatch && bMatch) return 1;
        return 0;
      });
    }
    
    if (region) {
      personalizedJobs.sort((a, b) => {
        const aMatch = a.location.toLowerCase().includes(region.toLowerCase());
        const bMatch = b.location.toLowerCase().includes(region.toLowerCase());
        
        if (aMatch && !bMatch) return -1;
        if (!aMatch && bMatch) return 1;
        return 0;
      });
    }
    
    return personalizedJobs.slice(0, 10);
  },

  toggleDataSource: () => {
    set(state => ({ useSupabase: !state.useSupabase }));
    // Refetch jobs with new data source
    get().fetchJobs();
  }
}));