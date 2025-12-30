import React from 'react';
import { Download, Search, Calendar, ChevronRight, Share2 } from 'lucide-react';
import { mockResults } from '../data/mockData';

const ResultsPage: React.FC = () => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Exam Results',
        text: 'Check out the latest exam results and download them here.',
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-neutral-900">Exam Results</h1>
        <button
          onClick={handleShare}
          className="btn btn-share text-sm"
          aria-label="Share results page"
        >
          <Share2 size={16} className="mr-2" /> Share
        </button>
      </div>
      
      <div className="bg-primary-light p-4 rounded-lg mb-8">
        <p className="text-neutral-800">
          Find the latest exam results of various government exams. Click on the download link to access the result PDF.
        </p>
      </div>
      
      <div className="mb-8">
        <div className="max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search results by exam name..."
              className="input w-full pr-10"
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500"
            >
              <Search size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="card overflow-hidden">
        <div className="bg-primary-light px-6 py-4">
          <h2 className="text-xl font-semibold">Latest Results</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Exam Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Result Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Result Type
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {mockResults.map((result) => (
                <tr key={result.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-neutral-900">{result.examName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-neutral-600">
                      <Calendar size={14} className="mr-2" />
                      {result.resultDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-success-light text-success">
                      {result.resultType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a 
                      href={result.downloadLink} 
                      className="btn btn-download flex items-center justify-center ml-auto w-auto"
                    >
                      <Download size={16} className="mr-1" /> Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {mockResults.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-neutral-600">No results found.</p>
          </div>
        )}
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4">Check Other Sections</h3>
          <ul className="space-y-2">
            <li>
              <a href="/admit-cards" className="flex items-center justify-between p-2 hover:bg-neutral-100 rounded">
                <span>Admit Cards</span>
                <ChevronRight size={16} className="text-neutral-400" />
              </a>
            </li>
            <li>
              <a href="/answer-keys" className="flex items-center justify-between p-2 hover:bg-neutral-100 rounded">
                <span>Answer Keys</span>
                <ChevronRight size={16} className="text-neutral-400" />
              </a>
            </li>
            <li>
              <a href="/syllabus" className="flex items-center justify-between p-2 hover:bg-neutral-100 rounded">
                <span>Syllabus</span>
                <ChevronRight size={16} className="text-neutral-400" />
              </a>
            </li>
          </ul>
        </div>
        
        <div className="card p-6 bg-primary-light border-none">
          <h3 className="text-xl font-semibold mb-4">Need Personalized Results?</h3>
          <p className="mb-4">
            Sign up or log in to receive notifications about results relevant to your profile and interests.
          </p>
          <a href="/signup" className="btn btn-primary">
            Create Account
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;