import React from 'react';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-neutral-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <GraduationCap size={24} className="text-primary mr-2" />
              <span className="font-semibold text-lg text-neutral-900">Exam<span className="text-primary">Info</span></span>
            </div>
            <p className="text-neutral-600 text-sm">
              Your one-stop platform for all government exam notifications, job listings, results, and more.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-neutral-500 hover:text-primary">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-neutral-500 hover:text-primary">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-neutral-500 hover:text-primary">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-neutral-500 hover:text-primary">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 tracking-wider uppercase mb-4">
              Resources
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/jobs" className="text-neutral-600 hover:text-primary text-sm">
                  Latest Jobs
                </Link>
              </li>
              <li>
                <Link to="/results" className="text-neutral-600 hover:text-primary text-sm">
                  Results
                </Link>
              </li>
              <li>
                <Link to="/admit-cards" className="text-neutral-600 hover:text-primary text-sm">
                  Admit Cards
                </Link>
              </li>
              <li>
                <Link to="/syllabus" className="text-neutral-600 hover:text-primary text-sm">
                  Syllabus
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 tracking-wider uppercase mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-neutral-600 hover:text-primary text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-600 hover:text-primary text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-neutral-600 hover:text-primary text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-neutral-600 hover:text-primary text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 tracking-wider uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/news" className="text-neutral-600 hover:text-primary text-sm">
                  Latest News
                </Link>
              </li>
              <li>
                <Link to="/notifications" className="text-neutral-600 hover:text-primary text-sm">
                  Notifications
                </Link>
              </li>
              <li>
                <Link to="/answer-keys" className="text-neutral-600 hover:text-primary text-sm">
                  Answer Keys
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-neutral-600 hover:text-primary text-sm">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-200 pt-6 mt-8 text-center">
          <p className="text-neutral-600 text-sm">
            © {new Date().getFullYear()} ExamInfo. Created by Manjit Chhonkar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;