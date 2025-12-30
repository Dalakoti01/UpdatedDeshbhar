import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink } from 'lucide-react';
import { NewsItem } from '../../store/newsStore';

interface NewsCardProps {
  news: NewsItem;
  compact?: boolean;
}

const NewsCard: React.FC<NewsCardProps> = ({ news, compact = false }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-neutral-200 p-3">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium line-clamp-2">
          <Link to={`/news/${news.id}`} className="hover:text-primary transition-colors">
            {news.title}
          </Link>
        </h3>
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-neutral-500 flex items-center">
            <Calendar size={12} className="mr-1" /> {news.date}
          </span>
          <Link 
            to={`/news/${news.id}`} 
            className="text-primary hover:text-primary-dark flex items-center font-medium"
          >
            Read <ExternalLink size={12} className="ml-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;