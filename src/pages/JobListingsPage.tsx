import React, { useEffect, useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useJobsStore } from '../store/jobsStore';
import JobCard from '../components/jobs/JobCard';

const JobListingsPage: React.FC = () => {
  const { jobs, filteredJobs, loading, error, fetchJobs, filterJobs, searchJobs } = useJobsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchJobs(searchQuery);
  };

  const handleFilterChange = () => {
    filterJobs({
      category: selectedCategory,
      location: selectedLocation
    });
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedLocation('');
    setSearchQuery('');
    fetchJobs(); // Reset to default jobs list
  };

  // Extract unique categories and locations for filter options
  const categories = [...new Set(jobs.map(job => job.category))];
  const locations = [...new Set(jobs.map(job => job.location))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-6">Latest Job Listings</h1>
      
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {/* Search and Filters */}
        <div className="md:w-1/3 lg:w-1/4">
          <div className="card mb-4">
            <div className="p-4">
              <form onSubmit={handleSearch}>
                <div className="relative mb-4">
                  <input
                    type="text"
                    placeholder="Search jobs..."
                    className="input w-full pr-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500"
                  >
                    <Search size={18} />
                  </button>
                </div>
              </form>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn btn-secondary w-full flex items-center justify-center"
              >
                <Filter size={16} className="mr-2" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>
          </div>
          
          {showFilters && (
            <div className="card animate-fade-in">
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-neutral-800">Filters</h3>
                  <button
                    onClick={clearFilters}
                    className="text-primary hover:text-primary-dark text-sm flex items-center"
                  >
                    <X size={14} className="mr-1" /> Clear All
                  </button>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="category" className="block text-sm font-medium text-neutral-700 mb-1">
                    Category
                  </label>
                  <select
                    id="category"
                    className="input w-full"
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setTimeout(handleFilterChange, 0);
                    }}
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="location" className="block text-sm font-medium text-neutral-700 mb-1">
                    Location
                  </label>
                  <select
                    id="location"
                    className="input w-full"
                    value={selectedLocation}
                    onChange={(e) => {
                      setSelectedLocation(e.target.value);
                      setTimeout(handleFilterChange, 0);
                    }}
                  >
                    <option value="">All Locations</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Job Listings */}
        <div className="flex-1">
          {loading ? (
            <div className="text-center p-8">
              <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-2 text-neutral-600">Loading jobs...</p>
            </div>
          ) : error ? (
            <div className="bg-error-light text-error p-4 rounded-lg">
              {error}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center p-8">
              <p className="text-neutral-600">No jobs found matching your criteria.</p>
              <button
                onClick={clearFilters}
                className="mt-4 btn btn-primary"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-neutral-600 mb-4">Found {filteredJobs.length} jobs</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobListingsPage;