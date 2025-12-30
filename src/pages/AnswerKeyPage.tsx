import React from 'react';
import { Download, Search, Calendar, ChevronRight } from 'lucide-react';
import { mockAnswerKeys } from '../data/mockData';

const AnswerKeyPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-6">Answer Keys</h1>
      
      <div className="bg-primary-light p-4 rounded-lg mb-8">
        <p className="text-neutral-800">
          Download official answer keys for various exams. You can estimate your score and check your performance before the results are declared.
        </p>
      </div>
      
      <div className="mb-8">
        <div className="max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search answer keys by exam name..."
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
          <h2 className="text-xl font-semibold">Available Answer Keys</h2>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Release Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {mockAnswerKeys.map((key) => (
                <tr key={key.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-neutral-900">{key.examName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-neutral-600">
                      <Calendar size={14} className="mr-2" />
                      {key.examDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-neutral-600">
                    {key.releaseDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a 
                      href={key.downloadLink} 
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
        
        {mockAnswerKeys.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-neutral-600">No answer keys available at the moment.</p>
          </div>
        )}
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4">How to Calculate Your Score</h3>
          <ol className="space-y-3 list-decimal pl-5">
            <li className="text-neutral-700">
              Download the answer key for your exam
            </li>
            <li className="text-neutral-700">
              Compare your answers with the official answer key
            </li>
            <li className="text-neutral-700">
              Check the marking scheme (usually +4 for correct, -1 for incorrect)
            </li>
            <li className="text-neutral-700">
              Calculate your raw score based on correct and incorrect answers
            </li>
            <li className="text-neutral-700">
              Check the official website for any updates on the normalization process if applicable
            </li>
          </ol>
        </div>
        
        <div className="card p-6 bg-primary-light border-none">
          <h3 className="text-xl font-semibold mb-4">Objection Procedure</h3>
          <p className="text-neutral-700 mb-4">
            If you find any discrepancy in the answer key, you can raise an objection by following these steps:
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li className="text-neutral-700">
              Visit the official website of the exam conducting body
            </li>
            <li className="text-neutral-700">
              Log in using your credentials
            </li>
            <li className="text-neutral-700">
              Pay the objection fee (if applicable)
            </li>
            <li className="text-neutral-700">
              Submit your objection with proper references and evidence
            </li>
            <li className="text-neutral-700">
              Track your objection status on the official website
            </li>
          </ul>
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Check Other Sections</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href="/results" className="card p-4 hover:border-primary transition-colors flex items-center">
            <span>Exam Results</span>
            <ChevronRight size={16} className="text-neutral-400 ml-auto" />
          </a>
          <a href="/admit-cards" className="card p-4 hover:border-primary transition-colors flex items-center">
            <span>Admit Cards</span>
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

export default AnswerKeyPage;