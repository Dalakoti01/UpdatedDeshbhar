import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { Job } from '../../store/jobsStore';

interface JobCardProps {
  job: Job;
  detailed?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, detailed = false }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-neutral-200 p-2.5 max-w-sm">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <h3 className="text-xs font-medium text-neutral-900 line-clamp-2 leading-tight">
                <Link to={`/jobs/${job.id}`} className="hover:text-primary transition-colors">
                  {job.title}
                </Link>
              </h3>
              {job.isNew && (
                <span className="bg-accent-light text-accent px-1 py-0.5 text-[9px] font-medium rounded-full flex-shrink-0">
                  New
                </span>
              )}
            </div>
            
            <div className="text-[10px] text-neutral-600 flex flex-col gap-0.5">
              <span className="flex items-center">
                <MapPin size={10} className="mr-1 text-neutral-400" />
                <span className="truncate">{job.location}</span>
              </span>
              <span className="flex items-center">
                <Calendar size={10} className="mr-1 text-neutral-400" />
                <span className="truncate">Last: {job.lastDate}</span>
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-100">
          <Link 
            to={`/jobs/${job.id}`} 
            className="text-primary hover:text-primary-dark text-[10px] font-medium flex items-center"
          >
            Details <ExternalLink size={10} className="ml-0.5" />
          </Link>
          
          <a 
            href={job.applyLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary text-[9px] py-1 px-2 rounded-md"
          >
            Apply
          </a>
        </div>
      </div>
    </div>
  );
};

export default JobCard;