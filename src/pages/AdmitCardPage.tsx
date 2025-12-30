import React from 'react';
import { Download, Search, Calendar, ChevronRight, Share2 } from 'lucide-react';
import { mockAdmitCards } from '../data/mockData';

const AdmitCardPage: React.FC = () => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Admit Cards',
        text: 'Download admit cards for various government exams here.',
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
        <h1 className="text-3xl font-bold text-neutral-900">Admit Cards</h1>
        <button
          onClick={handleShare}
          className="btn btn-share text-sm"
          aria-label="Share admit cards page"
        >
          <Share2 size={16} className="mr-2" /> Share
        </button>
      </div>
      
      <div className="bg-primary-light p-4 rounded-lg mb-8">
        <p className="text-neutral-800">
          Download admit cards for upcoming examinations. Make sure to check the exam date and carry your admit card to the examination center.
        </p>
      </div>
      
      <div className="mb-8">
        <div className="max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search admit cards by exam name..."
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
          <h2 className="text-xl font-semibold">Available Admit Cards</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Exam Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Exam Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {mockAdmitCards.map((card) => (
                <tr key={card.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-neutral-900">{card.examName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-neutral-600">
                      <Calendar size={14} className="mr-2" />
                      {card.examDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a 
                      href={card.downloadLink} 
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
        
        {mockAdmitCards.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-neutral-600">No admit cards available at the moment.</p>
          </div>
        )}
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4">Important Instructions</h3>
          <ul className="space-y-2 list-disc pl-5">
            <li className="text-neutral-700">
              Carry a valid photo ID along with the admit card
            </li>
            <li className="text-neutral-700">
              Reach the examination center at least 30 minutes before the exam
            </li>
            <li className="text-neutral-700">
              Check all details on the admit card for any discrepancies
            </li>
            <li className="text-neutral-700">
              Follow all COVID-19 guidelines at the examination center
            </li>
          </ul>
        </div>
        
        <div className="card p-6 bg-primary-light border-none">
          <h3 className="text-xl font-semibold mb-4">Need Personalized Updates?</h3>
          <p className="mb-4">
            Sign up or log in to receive notifications when admit cards for exams matching your profile are available.
          </p>
          <a href="/signup" className="btn btn-primary">
            Create Account
          </a>
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Check Other Sections</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href="/results" className="card p-4 hover:border-primary transition-colors flex items-center">
            <span>Exam Results</span>
            <ChevronRight size={16} className="text-neutral-400 ml-auto" />
          </a>
          <a href="/answer-keys" className="card p-4 hover:border-primary transition-colors flex items-center">
            <span>Answer Keys</span>
            <ChevronRight size={16} className="text-neutral-400 ml-auto" />
          </a>
          <a href="/syllabus" className="card p-4 hover:border-primary transition-colors flex items-center">
            <span>Syllabus</span>
            <ChevronRight size={16} className="text-neutral-400 ml-auto" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdmitCardPage;