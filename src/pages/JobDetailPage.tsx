import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, BookOpen, Award, CheckSquare, ExternalLink, ChevronLeft, Share2 } from 'lucide-react';
import { useJobsStore, Job } from '../store/jobsStore';

const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { jobs, fetchJobs } = useJobsStore();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadJob = async () => {
      if (jobs.length === 0) {
        await fetchJobs();
      }
      
      const foundJob = jobs.find(j => j.id === id);
      setJob(foundJob || null);
      setLoading(false);
    };
    
    loadJob();
  }, [id, jobs, fetchJobs]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job?.title,
        text: `Check out this job: ${job?.title} at ${job?.organization}`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard');
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center">
        <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-2 text-neutral-600">Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="card p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Job Not Found</h2>
          <p className="text-neutral-600 mb-6">The job listing you're looking for doesn't exist or has been removed.</p>
          <Link to="/jobs" className="btn btn-primary">
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link to="/jobs" className="text-neutral-600 hover:text-primary flex items-center text-sm">
          <ChevronLeft size={16} className="mr-1" /> Back to Job Listings
        </Link>
      </div>
      
      <div className="card mb-6">
        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mr-3">
                  {job.title}
                </h1>
                {job.isNew && (
                  <span className="bg-accent-light text-accent px-2 py-1 text-xs font-medium rounded">
                    New
                  </span>
                )}
              </div>
              <p className="text-lg text-neutral-700">{job.organization}</p>
            </div>
            
            <button
              onClick={handleShare}
              className="btn btn-share text-sm"
              aria-label="Share job"
            >
              <Share2 size={16} className="mr-2" /> Share
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center">
              <MapPin size={20} className="mr-3 text-primary" />
              <div>
                <p className="text-sm text-neutral-500">Location</p>
                <p className="font-medium">{job.location}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Calendar size={20} className="mr-3 text-primary" />
              <div>
                <p className="text-sm text-neutral-500">Posted Date</p>
                <p className="font-medium">{job.postedDate}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Clock size={20} className="mr-3 text-primary" />
              <div>
                <p className="text-sm text-neutral-500">Last Date</p>
                <p className="font-medium">{job.lastDate}</p>
              </div>
            </div>
          </div>
          
          {/* Important Dates Section */}
          {(job.applyStartDate || job.examDate || job.admitCardDate) && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Important Dates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {job.applyStartDate && (
                  <div className="bg-neutral-50 p-3 rounded-lg">
                    <p className="text-sm text-neutral-500 mb-1">Online Apply Start Date</p>
                    <p className="font-semibold">{new Date(job.applyStartDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                )}
                <div className="bg-neutral-50 p-3 rounded-lg">
                  <p className="text-sm text-neutral-500 mb-1">Online Apply Last Date</p>
                  <p className="font-semibold">{new Date(job.lastDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                {job.examDate && (
                  <div className="bg-neutral-50 p-3 rounded-lg">
                    <p className="text-sm text-neutral-500 mb-1">Exam Date</p>
                    <p className="font-semibold">{new Date(job.examDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                )}
                {job.admitCardDate && (
                  <div className="bg-neutral-50 p-3 rounded-lg">
                    <p className="text-sm text-neutral-500 mb-1">Admit Card</p>
                    <p className="font-semibold">{job.admitCardDate}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Job Description Section */}
          <div className="border-t border-neutral-200 pt-6 mb-6">
            <h2 className="text-xl font-semibold mb-3">Job Description</h2>
            <p className="text-neutral-700 mb-6 whitespace-pre-line">
              {job.description}
            </p>
            
            <h2 className="text-xl font-semibold mb-3">Eligibility Criteria</h2>
            <p className="text-neutral-700 mb-6">
              {job.eligibility}
            </p>
          </div>

          {/* Application Fee Section */}
          {job.applicationFee && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Application Fee</h2>
              <div className="bg-neutral-50 p-4 rounded-lg space-y-2">
                {job.applicationFee.general && (
                  <p className="text-sm"><span className="font-semibold">For General, OBC, EWS:</span> {job.applicationFee.general}</p>
                )}
                {job.applicationFee.scSt && (
                  <p className="text-sm"><span className="font-semibold">For SC / ST:</span> {job.applicationFee.scSt}</p>
                )}
                {job.applicationFee.female && (
                  <p className="text-sm"><span className="font-semibold">For All Female Category:</span> {job.applicationFee.female}</p>
                )}
                {job.applicationFee.paymentMode && job.applicationFee.paymentMode.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-semibold mb-2">Payment Mode (Online):</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {job.applicationFee.paymentMode.map((mode: string, idx: number) => (
                        <li key={idx}>{mode}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Age Limits Section */}
          {job.ageLimit && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Age Limits</h2>
              <div className="bg-neutral-50 p-4 rounded-lg">
                {job.ageLimit.min && job.ageLimit.max && (
                  <p className="text-sm mb-2">
                    <span className="font-semibold">Age Between:</span> {job.ageLimit.min} to {job.ageLimit.max}
                  </p>
                )}
                {job.ageLimit.asOn && (
                  <p className="text-xs text-neutral-600">As per {job.ageLimit.asOn}</p>
                )}
              </div>
            </div>
          )}

          {/* Total Posts */}
          {job.totalPosts && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Total Post</h2>
              <div className="bg-primary/10 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-primary">{job.totalPosts}</p>
              </div>
            </div>
          )}

          {/* Vacancy Details Table */}
          {job.vacancyDetails && job.vacancyDetails.length > 0 && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Vacancy Details</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-neutral-300">
                  <thead>
                    <tr className="bg-primary/10">
                      <th className="border border-neutral-300 p-3 text-left text-sm font-semibold">Post Name</th>
                      <th className="border border-neutral-300 p-3 text-left text-sm font-semibold">No. Of Post</th>
                      {job.vacancyDetails[0].eligibility && (
                        <th className="border border-neutral-300 p-3 text-left text-sm font-semibold">Eligibility Criteria</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {job.vacancyDetails.map((vacancy: any, idx: number) => (
                      <tr key={idx} className="hover:bg-neutral-50">
                        <td className="border border-neutral-300 p-3 text-sm">{vacancy.postName}</td>
                        <td className="border border-neutral-300 p-3 text-sm">{vacancy.noOfPosts}</td>
                        {vacancy.eligibility && (
                          <td className="border border-neutral-300 p-3 text-sm">{vacancy.eligibility}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Mode of Selection */}
          {job.modeOfSelection && job.modeOfSelection.length > 0 && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Mode Of Selection</h2>
              <div className="bg-neutral-50 p-4 rounded-lg">
                <div className="flex flex-wrap gap-2">
                  {job.modeOfSelection.map((mode: string, idx: number) => (
                    <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm border border-neutral-300">
                      {mode}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Instructions to Fill the Form */}
          <div className="border-t border-neutral-200 pt-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Instruction to Fill the Form</h2>
            <div className="bg-neutral-50 p-4 rounded-lg">
              <ul className="list-disc list-inside space-y-1 text-sm text-neutral-700">
                <li>Read the official notification carefully before applying for the form.</li>
                <li>Keep all required documents ready – photo, signature, ID proof, and educational certificates.</li>
                <li>Fill all details (name, father&apos;s name, date of birth, address, etc.) as per your official documents.</li>
                <li>Check eligibility criteria like age limit, education qualification, and other requirements.</li>
                <li>Before final submission, re-check all entered details and preview the application form.</li>
                <li>Pay the application fee (if applicable) through the prescribed online payment modes only.</li>
                <li>After submission, take a print out / save a copy of the final submitted form for future reference.</li>
              </ul>
            </div>
          </div>

          {/* Important Links */}
          {(job.officialNotificationLink || job.officialWebsite) && (
            <div className="border-t border-neutral-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Important Links</h2>
              <div className="space-y-3">
                {job.applyLink && (
                  <a 
                    href={job.applyLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-neutral-50 p-3 rounded-lg hover:bg-neutral-100 transition-colors"
                  >
                    <span className="font-medium">Apply Online Link</span>
                    <ExternalLink size={16} className="text-primary" />
                  </a>
                )}
                {job.officialNotificationLink && (
                  <a 
                    href={job.officialNotificationLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-neutral-50 p-3 rounded-lg hover:bg-neutral-100 transition-colors"
                  >
                    <span className="font-medium">Check Official Notification</span>
                    <ExternalLink size={16} className="text-primary" />
                  </a>
                )}
                {job.officialWebsite && (
                  <a 
                    href={job.officialWebsite} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-neutral-50 p-3 rounded-lg hover:bg-neutral-100 transition-colors"
                  >
                    <span className="font-medium">Official Website</span>
                    <ExternalLink size={16} className="text-primary" />
                  </a>
                )}
              </div>
            </div>
          )}
          
          <div className="border-t border-neutral-200 pt-6">
            <div className="flex flex-wrap gap-2 mb-6">
              {job.tags.map((tag) => (
                <span key={tag} className="bg-neutral-100 text-neutral-600 px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <a 
                href={job.applyLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary w-full sm:w-auto flex-1"
              >
                Apply Now <ExternalLink size={16} className="ml-2" />
              </a>
              <button className="btn btn-save-later w-full sm:w-auto flex-1">Save for Later</button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-5">
          <div className="flex items-center mb-3">
            <BookOpen size={20} className="text-primary mr-2" />
            <h3 className="font-semibold">Syllabus</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-3">
            Check the detailed syllabus for this exam to prepare effectively.
          </p>
          <Link to="/syllabus" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
            View Syllabus <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
        
        <div className="card p-5">
          <div className="flex items-center mb-3">
            <Award size={20} className="text-primary mr-2" />
            <h3 className="font-semibold">Answer Keys</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-3">
            Access answer keys after the exam to evaluate your performance.
          </p>
          <Link to="/answer-keys" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
            View Answer Keys <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
        
        <div className="card p-5">
          <div className="flex items-center mb-3">
            <CheckSquare size={20} className="text-primary mr-2" />
            <h3 className="font-semibold">Results</h3>
          </div>
          <p className="text-sm text-neutral-600 mb-3">
            Check results once they are declared to know your selection status.
          </p>
          <Link to="/results" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center">
            View Results <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
      </div>
      
      <div className="text-center mt-8">
        <p className="text-neutral-600 mb-3">
          Looking for more opportunities? Browse more job listings.
        </p>
        <Link to="/jobs" className="btn btn-primary">
          Explore More Jobs
        </Link>
      </div>
    </div>
  );
};

export default JobDetailPage;