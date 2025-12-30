import React from 'react';
import { Download, Search, BookOpen, List, ChevronRight } from 'lucide-react';
import { mockSyllabus } from '../data/mockData';

const SyllabusPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-6">Exam Syllabus</h1>
      
      <div className="bg-primary-light p-4 rounded-lg mb-8">
        <p className="text-neutral-800">
          Access detailed syllabus for various competitive exams. Understanding the syllabus is the first step towards effective exam preparation.
        </p>
      </div>
      
      <div className="mb-8">
        <div className="max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search syllabus by exam name..."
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
      
      <div className="card overflow-hidden mb-8">
        <div className="bg-primary-light px-6 py-4">
          <h2 className="text-xl font-semibold">Available Syllabus</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Exam Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Subjects
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {mockSyllabus.map((syllabus) => (
                <tr key={syllabus.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-neutral-900">{syllabus.examName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {syllabus.subjects.map((subject, index) => (
                        <span 
                          key={index}
                          className="bg-neutral-100 text-neutral-600 px-2 py-1 rounded text-xs"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a 
                      href={syllabus.downloadLink} 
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
        
        {mockSyllabus.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-neutral-600">No syllabus available at the moment.</p>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center mb-4">
            <BookOpen size={24} className="text-primary mr-3" />
            <h3 className="text-xl font-semibold">Study Material</h3>
          </div>
          <p className="text-neutral-700 mb-4">
            Access recommended books, guides, and study materials for effective exam preparation.
          </p>
          <a href="#" className="text-primary hover:text-primary-dark flex items-center">
            Explore Resources <ChevronRight size={16} className="ml-1" />
          </a>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center mb-4">
            <List size={24} className="text-primary mr-3" />
            <h3 className="text-xl font-semibold">Previous Year Papers</h3>
          </div>
          <p className="text-neutral-700 mb-4">
            Practice with previous year question papers to understand the exam pattern and difficulty level.
          </p>
          <a href="#" className="text-primary hover:text-primary-dark flex items-center">
            View Papers <ChevronRight size={16} className="ml-1" />
          </a>
        </div>
        
        <div className="card p-6 bg-primary-light border-none">
          <h3 className="text-xl font-semibold mb-4">Preparation Tips</h3>
          <ul className="space-y-2 list-disc pl-5">
            <li className="text-neutral-700">
              Understand the complete syllabus before starting preparation
            </li>
            <li className="text-neutral-700">
              Create a study plan with dedicated time for each subject
            </li>
            <li className="text-neutral-700">
              Practice with previous year question papers
            </li>
            <li className="text-neutral-700">
              Focus on weaker areas while maintaining strength in other subjects
            </li>
          </ul>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <h3 className="text-xl font-semibold mb-4">Can't find what you're looking for?</h3>
        <p className="text-neutral-700 mb-6 max-w-2xl mx-auto">
          Sign up to get personalized recommendations and notifications about new syllabus updates for exams matching your profile.
        </p>
        <a href="/signup" className="btn btn-primary">
          Create Account
        </a>
      </div>
    </div>
  );
};

export default SyllabusPage;