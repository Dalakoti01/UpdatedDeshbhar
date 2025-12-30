import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Bell, Search, Mic, GraduationCap, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useLanguageStore } from '../../store/languageStore';
import { useJobsStore } from '../../store/jobsStore';
import { useNotificationsStore } from '../../store/notificationsStore';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isImageToolsOpen, setIsImageToolsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceSearch, setIsVoiceSearch] = useState(false);
  const [hasClickedSignIn, setHasClickedSignIn] = useState(false);
  const { isLoggedIn, user } = useAuthStore();
  const { language, setLanguage } = useLanguageStore();
  const { searchJobs } = useJobsStore();
  const { unreadCount } = useNotificationsStore();
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);
  const toggleVoiceSearch = () => {
    setIsVoiceSearch(!isVoiceSearch);
    // Simulate voice search activation
    if (!isVoiceSearch) {
      setTimeout(() => setIsVoiceSearch(false), 3000);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Perform the search
      searchJobs(searchQuery);
      // Navigate to jobs page to show results
      navigate('/jobs');
      // Close search overlay
      setIsSearchOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const handleSignInClick = () => {
    setHasClickedSignIn(true);
  };

  return (
    <header className="sticky-header">
      <div className="flex items-center justify-between h-16 w-full px-4 sm:px-6 lg:px-8">
        {/* Logo - Absolute Left */}
        <div className="flex-shrink-0">
          <Link to="/" className="logo-facebook-style">
            <div className="logo-facebook-bg">
              <span className="logo-facebook-text">Deshbhar Exam</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation - Center */}
        <nav className="hidden md:flex items-center space-x-1 absolute left-1/2 transform -translate-x-1/2">
          <Link to="/age-calculator" className="nav-link">{language === 'en' ? 'Age Calculator' : 'आयु कैलकुलेटर'}</Link>
          <div className="relative">
            <button 
              onClick={() => setIsImageToolsOpen(!isImageToolsOpen)}
              className="nav-link flex items-center space-x-1"
            >
              <span>{language === 'en' ? 'Image Resize/Modify' : 'छवि आकार/संशोधन'}</span>
              <svg 
                className={`w-4 h-4 transition-transform duration-200 ${isImageToolsOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Image Tools Dropdown */}
            {isImageToolsOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                <Link 
                  to="/image-resize" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors duration-200"
                  onClick={() => setIsImageToolsOpen(false)}
                >
                  {language === 'en' ? 'Image Resize' : 'छवि आकार बदलें'}
                </Link>
                <Link 
                  to="/image-to-pdf" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors duration-200"
                  onClick={() => setIsImageToolsOpen(false)}
                >
                  {language === 'en' ? 'Image to PDF' : 'छवि से PDF'}
                </Link>
                <Link 
                  to="/image-compress" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors duration-200"
                  onClick={() => setIsImageToolsOpen(false)}
                >
                  {language === 'en' ? 'Image Compress' : 'छवि संपीड़न'}
                </Link>
                <Link 
                  to="/image-convert" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors duration-200"
                  onClick={() => setIsImageToolsOpen(false)}
                >
                  {language === 'en' ? 'Image Convert' : 'छवि रूपांतरण'}
                </Link>
              </div>
            )}
          </div>
            <Link to="/answer-keys" className="nav-link">{language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी'}</Link>
            <Link to="/syllabus" className="nav-link">{language === 'en' ? 'Syllabus' : 'पाठ्यक्रम'}</Link>
            <Link to="/news" className="nav-link">{language === 'en' ? 'News' : 'समाचार'}</Link>
          </nav>

        {/* Actions - Absolute Right */}
          <div className="flex items-center space-x-2">
          {!isHomePage && (
            <button
              onClick={toggleSearch}
              className="btn btn-ghost p-2"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
          )}
            
            <Link 
              to="/notifications" 
              className="btn btn-ghost p-2 relative"
              aria-label="Notifications"
            >
            <Bell 
              size={20} 
              className={`transition-all duration-500 ${
                unreadCount > 0 
                  ? 'text-white bg-red-500 rounded-full p-1 animate-bounce shadow-lg drop-shadow-lg hover:scale-125 hover:rotate-12 hover:bg-red-600' 
                  : 'text-gray-600 hover:scale-110 hover:text-primary'
              }`} 
            />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </Link>
            
            <button
              onClick={toggleLanguage}
              className="btn btn-ghost text-sm font-medium"
            >
              {language === 'en' ? 'हिंदी' : 'ENG'}
            </button>
            
            {isLoggedIn ? (
              <Link 
                to="/profile"
                className="btn btn-ghost p-2"
                aria-label="Profile"
              >
                <User size={20} />
              </Link>
            ) : (
            <div className="relative">
              <Link to="/login" className="btn btn-primary text-sm" onClick={handleSignInClick}>
                {language === 'en' ? 'Sign In' : 'साइन इन'}
              </Link>
              {/* New User Instruction Box - Only show if user hasn't clicked sign-in yet */}
              {!hasClickedSignIn && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg shadow-xl border border-primary-light p-3 z-50 animate-pulse">
                  <div className="flex items-start space-x-2">
                    <div className="flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium leading-tight">
                        {language === 'en' 
                          ? 'You may sign in for having a personalised experience!'
                          : 'आप एक व्यक्तिगत अनुभव के लिए साइन इन कर सकते हैं!'
                        }
                      </p>
                    </div>
                  </div>
                  {/* Arrow pointing to sign-in button */}
                  <div className="absolute -top-2 right-4 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-primary"></div>
                </div>
              )}
            </div>
            )}
            
            <button
              onClick={toggleMenu}
              className="btn btn-ghost p-2 md:hidden"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute inset-x-0 top-16 bg-white/95 backdrop-blur-lg border-b border-neutral-200 p-4 animate-slide-up z-50">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder={language === 'en' ? "Search for exams, jobs, results..." : "परीक्षाओं, नौकरियों, परिणामों के लिए खोजें..."}
              className="search-bar pr-20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
              <button 
                type="button"
                onClick={toggleVoiceSearch}
                className={`p-2 rounded-full transition-colors ${
                  isVoiceSearch ? 'text-accent bg-accent-light' : 'text-neutral-500 hover:text-primary'
                }`}
                aria-label="Voice search"
              >
                <Mic size={20} />
              </button>
              <button 
                type="submit"
                className="p-2 text-primary hover:text-primary-dark"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>
            {isVoiceSearch && (
              <div className="absolute mt-2 inset-x-0 bg-white p-3 rounded-xl shadow-md border border-neutral-200 text-center text-sm animate-pulse">
                {language === 'en' ? 'Listening... Speak now' : 'सुन रहा हूं... अब बोलिए'}
              </div>
            )}
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden animate-slide-up">
          <div className="px-4 pt-2 pb-3 space-y-1 bg-white border-b border-neutral-200">
            <Link to="/age-calculator" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Age Calculator' : 'आयु कैलकुलेटर'}</Link>
            <div className="relative">
              <button 
                onClick={() => setIsImageToolsOpen(!isImageToolsOpen)}
                className="block tab w-full text-left flex items-center justify-between"
              >
                <span>{language === 'en' ? 'Image Resize/Modify' : 'छवि आकार/संशोधन'}</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${isImageToolsOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Mobile Image Tools Dropdown */}
              {isImageToolsOpen && (
                <div className="ml-4 mt-2 space-y-1">
                  <Link to="/image-resize" className="block tab text-sm" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Image Resize' : 'छवि आकार बदलें'}</Link>
                  <Link to="/image-to-pdf" className="block tab text-sm" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Image to PDF' : 'छवि से PDF'}</Link>
                  <Link to="/image-compress" className="block tab text-sm" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Image Compress' : 'छवि संपीड़न'}</Link>
                  <Link to="/image-convert" className="block tab text-sm" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Image Convert' : 'छवि रूपांतरण'}</Link>
                </div>
              )}
            </div>
            <Link to="/answer-keys" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी'}</Link>
            <Link to="/syllabus" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Syllabus' : 'पाठ्यक्रम'}</Link>
            <Link to="/news" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'News' : 'समाचार'}</Link>
          </div>
        </nav>
      )}

      {/* Mobile Navigation Bar */}
      <nav className="mobile-menu">
        <Link to="/" className="flex flex-col items-center text-neutral-600 hover:text-primary">
          <GraduationCap size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Home' : 'होम'}</span>
        </Link>
        <button 
          onClick={toggleSearch}
          className="flex flex-col items-center text-neutral-600 hover:text-primary"
        >
          <Search size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Search' : 'खोज'}</span>
        </button>
        <Link to="/notifications" className="flex flex-col items-center text-neutral-600 hover:text-primary">
          <Bell size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Alerts' : 'सूचनाएं'}</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center text-neutral-600 hover:text-primary">
          <User size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Profile' : 'प्रोफाइल'}</span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;