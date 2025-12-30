import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Sidebar from './components/layout/Sidebar';
import HomePage from './pages/HomePage';
import JobListingsPage from './pages/JobListingsPage';
import ResultsPage from './pages/ResultsPage';
import AdmitCardPage from './pages/AdmitCardPage';
import SyllabusPage from './pages/SyllabusPage';
import AnswerKeyPage from './pages/AnswerKeyPage';
import ProfilePage from './pages/ProfilePage';
import NewsPage from './pages/NewsPage';
import NotificationsPage from './pages/NotificationsPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import JobDetailPage from './pages/JobDetailPage';

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);



  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSidebarToggle = (collapsed: boolean) => {
    setIsSidebarCollapsed(collapsed);
  };

  const handleMobileSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onSidebarToggle={handleMobileSidebarToggle} />
      <div className="flex flex-grow relative">
        <Sidebar onToggle={handleSidebarToggle} />
        <main className={`flex-grow transition-all duration-300 ${
          isMobile ? 'ml-0' : isSidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/jobs" element={<JobListingsPage />} />
            <Route path="/jobs/:id" element={<JobDetailPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/admit-cards" element={<AdmitCardPage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="/answer-keys" element={<AnswerKeyPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;