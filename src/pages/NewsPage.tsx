import React, { useEffect, useState } from 'react';
import { Search, Share2 } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';
import NewsCard from '../components/news/NewsCard';

const NewsPage: React.FC = () => {
  const { news, loading, error, fetchNews } = useNewsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredNews, setFilteredNews] = useState(news);
  const [selectedCategory, setSelectedCategory] = useState('');
  
  useEffect(() => {
    fetchNews();
  }, [fetchNews]);
  
  useEffect(() => {
    if (news.length > 0) {
      let filtered = [...news];
      
      // Apply search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(item => 
          item.title.toLowerCase().includes(query) || 
          item.summary.toLowerCase().includes(query) ||
          item.content.toLowerCase().includes(query)
        );
      }
      
      // Apply category filter
      if (selectedCategory) {
        filtered = filtered.filter(item => 
          item.category === selectedCategory
        );
      }
      
      setFilteredNews(filtered);
    } else {
      setFilteredNews([]);
    }
  }, [news, searchQuery, selectedCategory]);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // The filtering is already handled in the useEffect
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Latest Exam News & Updates',
        text: 'Check out the latest news and updates about government exams, results, and notifications.',
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard');
    }
  };
  
  // Extract unique categories
  const categories = [...new Set(news.map(item => item.category))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-neutral-900">Latest News & Updates</h1>
        <button
          onClick={handleShare}
          className="btn btn-share text-sm"
          aria-label="Share news page"
        >
          <Share2 size={16} className="mr-2" /> Share
        </button>
      </div>
      
      <div className="mb-8">
        <form onSubmit={handleSearch} className="max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search news..."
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
      </div>
      
      <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            !selectedCategory 
              ? 'bg-primary text-white' 
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
          onClick={() => setSelectedCategory('')}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              selectedCategory === category 
                ? 'bg-primary text-white' 
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      {loading ? (
        <div className="text-center p-8">
          <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2 text-neutral-600">Loading news...</p>
        </div>
      ) : error ? (
        <div className="bg-error-light text-error p-4 rounded-lg">
          {error}
        </div>
      ) : filteredNews.length === 0 ? (
        <div className="text-center p-8">
          <p className="text-neutral-600">No news found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('');
            }}
            className="mt-4 btn btn-primary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {/* Featured news */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Featured News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredNews.slice(0, 2).map(item => (
                <NewsCard key={item.id} news={item} />
              ))}
            </div>
          </div>
          
          {/* All news */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">All News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredNews.slice(2).map(item => (
                <NewsCard key={item.id} news={item} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NewsPage;