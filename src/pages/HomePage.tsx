import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mic, Calendar, FileText, CheckSquare, Award, BookOpen, ExternalLink, ArrowRight, Bell } from 'lucide-react';
import { useJobsStore } from '../store/jobsStore';
import { useNewsStore } from '../store/newsStore';
import { useAuthStore } from '../store/authStore';
import { useLanguageStore } from '../store/languageStore';
import JobCard from '../components/jobs/JobCard';
import NewsCard from '../components/news/NewsCard';
import { mockJobs, mockAdmitCards, mockResults } from '../data/mockData';

const HomePage: React.FC = () => {
  const [isVoiceSearch, setIsVoiceSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { jobs, fetchJobs, getPersonalizedJobs, searchJobs } = useJobsStore();
  const { latestNews, fetchLatestNews } = useNewsStore();
  const { isLoggedIn, user } = useAuthStore();
  const { language } = useLanguageStore();
  const [showPersonalized, setShowPersonalized] = useState(true);
  const [displayedJobs, setDisplayedJobs] = useState<typeof jobs>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchJobs();
    fetchLatestNews();
  }, [fetchJobs, fetchLatestNews]);

  useEffect(() => {
    if (isLoggedIn && user && showPersonalized) {
      const personalizedJobs = getPersonalizedJobs(
        user.age,
        user.education,
        user.gender,
        user.region
      );
      setDisplayedJobs(personalizedJobs);
    } else {
      setDisplayedJobs(jobs.slice(0, 10));
    }
  }, [isLoggedIn, user, jobs, getPersonalizedJobs, showPersonalized]);

  const toggleVoiceSearch = () => {
    setIsVoiceSearch(!isVoiceSearch);
    if (!isVoiceSearch) {
      setTimeout(() => setIsVoiceSearch(false), 3000);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchJobs(searchQuery);
      setDisplayedJobs(jobs.filter(job => 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    }
  };

  const categories = [
    { name: language === 'en' ? 'Latest Jobs' : 'नवीनतम नौकरियां', icon: <Calendar size={20} />, path: '/jobs' },
    { name: language === 'en' ? 'Results' : 'परिणाम', icon: <CheckSquare size={20} />, path: '/results' },
    { name: language === 'en' ? 'Admit Cards' : 'प्रवेश पत्र', icon: <FileText size={20} />, path: '/admit-cards' },
    { name: language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी', icon: <Award size={20} />, path: '/answer-keys' },
    { name: language === 'en' ? 'Syllabus' : 'पाठ्यक्रम', icon: <BookOpen size={20} />, path: '/syllabus' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <section className="mb-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 mb-3">
            {language === 'en' ? (
              <>Find Your Perfect <span style={{ color: '#ef4444' }}>Government Job</span></>
            ) : (
              <>अपनी आदर्श <span style={{ color: '#ef4444' }}>सरकारी नौकरी</span> खोजें</>
            )}
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm sm:text-base">
            {language === 'en' 
              ? 'Your one-stop platform for all government job notifications, exam results, admit cards, and more.'
              : 'सभी सरकारी नौकरी अधिसूचनाओं, परीक्षा परिणामों, प्रवेश पत्रों और अधिक के लिए आपका वन-स्टॉप प्लेटफॉर्म।'
            }
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="flex items-center border-2 border-primary rounded-xl overflow-hidden shadow-sm bg-white">
              <input
                type="text"
                placeholder={language === 'en' ? "Ask anything.  Eg- what is the age limit for SSC GD" : "कुछ भी पूछें।\nजैसे- SSC GD की आयु सीमा क्या है"}
                className="w-full px-4 py-2.5 focus:outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                onClick={toggleVoiceSearch}
                className={`p-2.5 ${isVoiceSearch ? 'text-accent' : 'text-neutral-500'} hover:text-primary transition-colors`}
                aria-label="Voice search"
              >
                <Mic size={18} />
              </button>
              <button
                type="submit"
                className="bg-primary px-4 py-2.5 text-white hover:bg-primary-dark transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
            </div>
            {isVoiceSearch && (
              <div className="absolute mt-2 inset-x-0 bg-white p-3 rounded-xl shadow-md border border-neutral-200 text-center text-xs">
                {language === 'en' ? 'Listening... Speak now' : 'सुन रहा हूं... अब बोलिए'}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Hot Entries Section */}
      <section className="mb-8">
        <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-text flex items-center">
              <span className="bg-gradient-to-r from-red-500 to-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold mr-3 shadow-lg animate-pulse">🔥 HOT ENTRIES</span>
            </h2>
            <Link to="/hot-entries" className="text-primary hover:text-primary-dark text-sm font-medium inline-flex items-center bg-primary/10 px-3 py-1 rounded-lg">
              {language === 'en' ? 'View All' : 'सभी देखें'} <ArrowRight size={14} className="ml-1" />
              </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* Hot Entries - Mixed Categories - Only 4 items total */}
            {[
              // First 2 jobs
              ...displayedJobs.slice(0, 2).map((job: any) => ({
                id: `job-${job.id}`,
                type: 'job',
                data: job,
                icon: <Calendar size={16} className="text-primary" />,
                title: job.title,
                subtitle: job.organization,
                isNew: job.isNew,
                bgClass: 'bg-white',
                borderClass: 'border-gray-200'
              })),
              // 1 result
              ...mockResults.slice(0, 1).map((result: { id: string; examName: string; resultType: string; downloadLink: string }) => ({
                id: `result-${result.id}`,
                type: 'result',
                data: result,
                icon: <CheckSquare size={16} className="text-accent" />,
                title: result.examName,
                subtitle: result.resultType,
                isNew: false,
                bgClass: 'bg-white',
                borderClass: 'border-gray-200'
              })),
              // 1 admit card
              ...mockAdmitCards.slice(0, 1).map((card: { id: string; examName: string; examDate: string; downloadLink: string }) => ({
                id: `card-${card.id}`,
                type: 'admit',
                data: card,
                icon: <FileText size={16} className="text-primary" />,
                title: card.examName,
                subtitle: `Exam: ${card.examDate}`,
                isNew: false,
                bgClass: 'bg-white',
                borderClass: 'border-gray-200'
              }))
            ].slice(0, 4).map((item) => (
              <div key={item.id} className={`${item.bgClass} rounded-lg p-3 border ${item.borderClass} hover:shadow-md transition-all duration-200 hover:scale-105`}>
                <div className="flex items-center justify-center mb-2">
                  {item.icon}
                </div>
                <p className="text-xs font-medium text-text text-center line-clamp-2 mb-2">{item.title}</p>
                <p className="text-xs text-text-secondary text-center truncate">{item.subtitle}</p>
                {item.isNew && (
                  <div className="flex justify-center mt-2">
                    <span className="badge-new text-xs">New</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area - Three Parallel Sections (Bottom Left) */}
      <div className="flex flex-col md:flex-row gap-6 mt-10">
        {/* Four Equal Columns: Latest Jobs, Results, Admit Cards, News */}
        <div className="flex flex-1 gap-4 justify-start w-full">
          {/* Latest Jobs */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-[#6EC1D1]" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">Latest Jobs</h2>
            </div>
            <div className="space-y-2 p-3">
              {displayedJobs.slice(0, 10).map((job: any) => (
                <div key={job.id} className="border-b border-gray-100 pb-2 last:border-b-0 last:pb-0 hover:bg-neutral-50 rounded px-2 py-1 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium line-clamp-2 mb-1">
                        <Link to={`/jobs/${job.id}`} className="hover:text-primary transition-colors text-neutral-900">
                          {job.title}
                        </Link>
                      </h3>
                      <div className="flex items-center text-xs text-neutral-500">
                        <Calendar size={12} className="mr-1" />
                        <span>Last Date: {new Date(job.lastDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Link 
                        to={`/jobs/${job.id}`} 
                        className="text-primary hover:text-primary-dark text-xs font-medium"
                        title="View Details"
                      >
                        <ExternalLink size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <Link to="/jobs" className="text-primary hover:text-primary-dark flex items-center text-xs font-medium justify-center">
                {language === 'en' ? 'View All Jobs' : 'सभी नौकरियां देखें'} <ArrowRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>
          {/* Results */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">Results</h2>
            </div>
            <div className="space-y-3">
              {(() => {
                const resultsByMonth = mockResults.slice(0, 25).reduce((acc: any, result: any) => {
                  const date = new Date(result.resultDate || result.date || '2025-01-01');
                  const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                  if (!acc[monthYear]) acc[monthYear] = [];
                  acc[monthYear].push(result);
                  return acc;
                }, {});

                const sortedMonths = Object.keys(resultsByMonth).sort((a, b) => {
                  const dateA = new Date(resultsByMonth[a][0].resultDate || resultsByMonth[a][0].date || '2025-01-01');
                  const dateB = new Date(resultsByMonth[b][0].resultDate || resultsByMonth[b][0].date || '2025-01-01');
                  return dateB.getTime() - dateA.getTime();
                });

                return sortedMonths.slice(0, 4).map((month) => (
                  <div key={month} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-neutral-200 p-3">
                    <div className="flex flex-col gap-3">
                      <div className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-lg inline-block w-fit">
                        {month}
                      </div>
                      <div className="space-y-2">
                        {resultsByMonth[month].slice(0, 3).map((result: any) => (
                          <div key={result.id} className="border-b border-gray-100 pb-2 last:border-b-0 last:pb-0">
                            <h3 className="text-sm font-medium line-clamp-2 mb-1">
                              <a 
                                href={result.downloadLink} 
                                className="hover:text-primary transition-colors"
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                {result.examName} – {result.resultType}
                              </a>
                            </h3>
                            
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-neutral-500 flex items-center">
                                <Calendar size={12} className="mr-1" /> {result.resultDate}
                              </span>
                              <a 
                                href={result.downloadLink} 
                                className="text-primary hover:text-primary-dark flex items-center font-medium"
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                Download <ExternalLink size={12} className="ml-0.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <Link to="/results" className="text-primary hover:text-primary-dark flex items-center text-xs font-medium justify-center">
                {language === 'en' ? 'View All Results' : 'सभी परिणाम देखें'} <ArrowRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>
          {/* Admit Cards */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">Admit Cards</h2>
            </div>
            <div className="space-y-3">
              {(() => {
                const cardsByMonth = mockAdmitCards.slice(0, 25).reduce((acc: any, card: any) => {
                  const date = new Date(card.admitCardDate || card.examDate || card.date || '2025-01-01');
                  const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                  if (!acc[monthYear]) acc[monthYear] = [];
                  acc[monthYear].push(card);
                  return acc;
                }, {});

                const sortedMonths = Object.keys(cardsByMonth).sort((a, b) => {
                  const dateA = new Date(cardsByMonth[a][0].admitCardDate || cardsByMonth[a][0].examDate || cardsByMonth[a][0].date || '2025-01-01');
                  const dateB = new Date(cardsByMonth[b][0].admitCardDate || cardsByMonth[b][0].examDate || cardsByMonth[b][0].date || '2025-01-01');
                  return dateB.getTime() - dateA.getTime();
                });

                return sortedMonths.slice(0, 4).map((month) => (
                  <div key={month} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-neutral-200 p-3">
                    <div className="flex flex-col gap-3">
                      <div className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-lg inline-block w-fit">
                        {month}
                      </div>
                      <div className="space-y-2">
                        {cardsByMonth[month].slice(0, 3).map((card: any) => (
                          <div key={card.id} className="border-b border-gray-100 pb-2 last:border-b-0 last:pb-0">
                            <h3 className="text-sm font-medium line-clamp-2 mb-1">
                              <a 
                                href={card.downloadLink} 
                                className="hover:text-primary transition-colors"
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                {card.examName}
                              </a>
                            </h3>
                            
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-neutral-500 flex items-center">
                                <Calendar size={12} className="mr-1" /> {card.examDate}
                              </span>
                              <a 
                                href={card.downloadLink} 
                                className="text-primary hover:text-primary-dark flex items-center font-medium"
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                Download <ExternalLink size={12} className="ml-0.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <Link to="/admit-cards" className="text-primary hover:text-primary-dark flex items-center text-xs font-medium justify-center">
                {language === 'en' ? 'View All Admit Cards' : 'सभी एडमिट कार्ड देखें'} <ArrowRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>
          {/* News */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">News</h2>
            </div>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {latestNews.slice(0, 8).map((item: any) => (
                <NewsCard key={item.id} news={item} compact />
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <Link to="/news" className="text-primary hover:text-primary-dark flex items-center text-xs font-medium justify-center">
                {language === 'en' ? 'View All News' : 'सभी समाचार देखें'} <ArrowRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="mt-8">
        <div className="bg-primary-light rounded-lg p-4 md:p-6 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3">
            {language === 'en' 
              ? 'Get Personalized Job Recommendations'
              : 'व्यक्तिगत नौकरी सिफारिशें प्राप्त करें'
            }
          </h2>
          <p className="text-neutral-700 mb-4 max-w-2xl mx-auto text-sm">
            {language === 'en'
              ? 'Sign up now to receive customized job alerts based on your qualifications and preferences.'
              : 'अपनी योग्यता और प्राथमिकताओं के आधार पर अनुकूलित नौकरी अलर्ट प्राप्त करने के लिए अभी साइन अप करें।'
            }
          </p>
          {!isLoggedIn ? (
            <div className="relative">
            <Link to="/signup" className="btn btn-primary text-sm">
              {language === 'en' ? 'Create Your Free Account' : 'अपना मुफ्त खाता बनाएं'}
            </Link>
            </div>
          ) : (
            <Link to="/profile" className="btn btn-primary text-sm">
              {language === 'en' ? 'Update Your Profile' : 'अपनी प्रोफ़ाइल अपडेट करें'}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;