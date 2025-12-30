import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  Briefcase, 
  FileText, 
  Award, 
  CheckSquare, 
  BookOpen, 
  Bell, 
  User,
  TrendingUp,
  Clock,
  Star,
  Calendar,
  Bookmark
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useLanguageStore } from '../../store/languageStore';

interface SidebarProps {
  onToggle?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onToggle }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const { isLoggedIn, user } = useAuthStore();
  const { language } = useLanguageStore();



  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    onToggle?.(isCollapsed);
  }, [isCollapsed, onToggle]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const navigationItems = [
    { path: '/', icon: Home, label: language === 'en' ? 'Home' : 'होम' },
    { path: '/jobs', icon: Briefcase, label: language === 'en' ? 'Jobs' : 'नौकरियां' },
    { path: '/results', icon: CheckSquare, label: language === 'en' ? 'Results' : 'परिणाम' },
    { path: '/admit-cards', icon: FileText, label: language === 'en' ? 'Admit Cards' : 'प्रवेश पत्र' },
    { path: '/answer-keys', icon: Award, label: language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी' },
    { path: '/syllabus', icon: BookOpen, label: language === 'en' ? 'Syllabus' : 'पाठ्यक्रम' },
    { path: '/news', icon: Bell, label: language === 'en' ? 'News' : 'समाचार' },
  ];

  const quickActions = [
    { icon: TrendingUp, label: language === 'en' ? 'Trending Jobs' : 'ट्रेंडिंग नौकरियां', count: '12' },
    { icon: Clock, label: language === 'en' ? 'Recent Updates' : 'हाल के अपडेट', count: '5' },
    { icon: Star, label: language === 'en' ? 'Saved Items' : 'सहेजे गए आइटम', count: '8' },
    { icon: Calendar, label: language === 'en' ? 'Upcoming Exams' : 'आगामी परीक्षाएं', count: '3' },
  ];

  return (
    <div className={`fixed left-0 top-16 h-full bg-white border-r border-neutral-200 shadow-lg transition-all duration-300 z-40 ${
      isCollapsed ? 'w-16' : 'w-64'
    } ${isMobile && isCollapsed ? 'transform -translate-x-full' : 'transform translate-x-0'}`}>
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-4 bg-primary text-white p-1.5 rounded-full shadow-lg hover:bg-primary-dark transition-all duration-200 hover:scale-105"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <div className="p-4 h-full overflow-y-auto">
        {/* User Profile Section */}
        {isLoggedIn && user && (
          <div className={`mb-6 ${isCollapsed ? 'text-center' : ''}`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center shadow-md">
                <User size={20} className="text-white" />
              </div>
              {!isCollapsed && (
                <div>
                  <p className="font-semibold text-sm text-neutral-800">{user.name}</p>
                  <p className="text-xs text-neutral-500">{user.email}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mb-6">
          <h3 className={`font-semibold text-neutral-700 mb-3 ${isCollapsed ? 'sr-only' : ''}`}>
            {language === 'en' ? 'Navigation' : 'नेविगेशन'}
          </h3>
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-md'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-primary hover:shadow-sm'
                  }`}
                >
                  <Icon size={20} />
                  {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className={`font-semibold text-neutral-700 mb-3 ${isCollapsed ? 'sr-only' : ''}`}>
            {language === 'en' ? 'Quick Actions' : 'त्वरित कार्य'}
          </h3>
          <div className="space-y-2">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              
              return (
                <div
                  key={index}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-gradient-to-r from-neutral-50 to-neutral-100 hover:from-neutral-100 hover:to-neutral-200 transition-all duration-200 cursor-pointer border border-neutral-200"
                >
                  <div className="flex items-center space-x-3">
                    <Icon size={16} className="text-primary" />
                    {!isCollapsed && <span className="text-sm text-neutral-700 font-medium">{action.label}</span>}
                  </div>
                  {!isCollapsed && (
                    <span className="bg-primary text-white text-xs px-2 py-1 rounded-full font-semibold shadow-sm">
                      {action.count}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        {!isCollapsed && (
          <div className="mb-6">
            <h3 className="font-semibold text-neutral-700 mb-3">
              {language === 'en' ? 'Recent Activity' : 'हाल की गतिविधि'}
            </h3>
            <div className="space-y-2">
              <div className="text-xs text-neutral-600 p-3 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-lg border border-neutral-200">
                <p className="font-semibold text-neutral-800">SSC GD 2024</p>
                <p className="text-neutral-600">Application deadline extended</p>
                <p className="text-xs text-neutral-500 mt-1">2 hours ago</p>
              </div>
              <div className="text-xs text-neutral-600 p-3 bg-gradient-to-r from-neutral-50 to-neutral-100 rounded-lg border border-neutral-200">
                <p className="font-semibold text-neutral-800">UPSC CSE 2024</p>
                <p className="text-neutral-600">Prelims result declared</p>
                <p className="text-xs text-neutral-500 mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Links */}
        {!isCollapsed && (
          <div>
            <h3 className="font-semibold text-neutral-700 mb-3">
              {language === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
            </h3>
            <div className="space-y-1">
              <Link to="/notifications" className="flex items-center space-x-2 px-3 py-2.5 text-sm text-neutral-600 hover:text-primary hover:bg-neutral-100 rounded-lg transition-all duration-200">
                <Bell size={16} />
                <span className="font-medium">{language === 'en' ? 'Notifications' : 'सूचनाएं'}</span>
              </Link>
              <Link to="/profile" className="flex items-center space-x-2 px-3 py-2.5 text-sm text-neutral-600 hover:text-primary hover:bg-neutral-100 rounded-lg transition-all duration-200">
                <User size={16} />
                <span className="font-medium">{language === 'en' ? 'Profile' : 'प्रोफाइल'}</span>
              </Link>
              <Link to="/bookmarks" className="flex items-center space-x-2 px-3 py-2.5 text-sm text-neutral-600 hover:text-primary hover:bg-neutral-100 rounded-lg transition-all duration-200">
                <Bookmark size={16} />
                <span className="font-medium">{language === 'en' ? 'Bookmarks' : 'बुकमार्क'}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar; 