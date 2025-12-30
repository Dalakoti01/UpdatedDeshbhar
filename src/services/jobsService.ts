import { supabase, type JobRow, type JobInsert } from '../lib/supabase';

export class JobsService {
  // Fetch all jobs with optional filtering
  static async fetchJobs(category?: string, limit?: number): Promise<JobRow[]> {
    try {
      let query = supabase
        .from('jobs')
        .select('*')
        .order('date', { ascending: false });

      if (category) {
        query = query.eq('category', category);
      }

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching jobs:', error);
        throw new Error(`Failed to fetch jobs: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      console.error('Jobs service error:', error);
      throw error;
    }
  }

  // Search jobs by title or description
  static async searchJobs(searchQuery: string): Promise<JobRow[]> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .order('date', { ascending: false });

      if (error) {
        console.error('Error searching jobs:', error);
        throw new Error(`Failed to search jobs: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      console.error('Jobs search error:', error);
      throw error;
    }
  }

  // Get jobs by category
  static async getJobsByCategory(category: string): Promise<JobRow[]> {
    return this.fetchJobs(category);
  }

  // Get latest jobs (last 30 days)
  static async getLatestJobs(limit: number = 10): Promise<JobRow[]> {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .gte('date', thirtyDaysAgo.toISOString().split('T')[0])
        .order('date', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Error fetching latest jobs:', error);
        throw new Error(`Failed to fetch latest jobs: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      console.error('Latest jobs service error:', error);
      throw error;
    }
  }

  // Insert a new job (admin functionality)
  static async createJob(job: JobInsert): Promise<JobRow> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .insert(job)
        .select()
        .single();

      if (error) {
        console.error('Error creating job:', error);
        throw new Error(`Failed to create job: ${error.message}`);
      }

      return data;
    } catch (error) {
      console.error('Create job service error:', error);
      throw error;
    }
  }

  // Update a job (admin functionality)
  static async updateJob(id: number, updates: Partial<JobInsert>): Promise<JobRow> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating job:', error);
        throw new Error(`Failed to update job: ${error.message}`);
      }

      return data;
    } catch (error) {
      console.error('Update job service error:', error);
      throw error;
    }
  }

  // Delete a job (admin functionality)
  static async deleteJob(id: number): Promise<void> {
    try {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting job:', error);
        throw new Error(`Failed to delete job: ${error.message}`);
      }
    } catch (error) {
      console.error('Delete job service error:', error);
      throw error;
    }
  }
}