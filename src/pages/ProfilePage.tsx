import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Edit, LogOut, Bell, BookmarkCheck, CheckCircle, Save } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useJobsStore } from '../store/jobsStore';

const ProfilePage: React.FC = () => {
  const { user, updateProfile, logout } = useAuthStore();
  const { getPersonalizedJobs } = useJobsStore();
  const navigate = useNavigate();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    age: user?.age || '',
    education: user?.education || '',
    gender: user?.gender || '',
    region: user?.region || ''
  });
  
  if (!user) {
    navigate('/login');
    return null;
  }
  
  const personalizedJobs = getPersonalizedJobs(
    user.age,
    user.education,
    user.gender,
    user.region
  );
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    updateProfile({
      age: typeof formData.age === 'string' ? parseInt(formData.age) : formData.age,
      education: formData.education,
      gender: formData.gender,
      region: formData.region
    });
    
    setIsEditing(false);
  };
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-8">Your Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center">
                    <User size={32} className="text-primary" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-xl font-semibold">
                      User #{user.id.slice(0, 4)}
                    </h2>
                    <p className="text-neutral-600">
                      {user.phone}
                    </p>
                  </div>
                </div>
                
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="btn btn-ghost"
                  >
                    <Edit size={18} className="mr-2" /> Edit Profile
                  </button>
                )}
              </div>
              
              {isEditing ? (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="age" className="block text-sm font-medium text-neutral-700 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        id="age"
                        name="age"
                        className="input w-full"
                        value={formData.age}
                        onChange={handleInputChange}
                        min="18"
                        max="100"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="education" className="block text-sm font-medium text-neutral-700 mb-1">
                        Education Qualification
                      </label>
                      <select
                        id="education"
                        name="education"
                        className="input w-full"
                        value={formData.education}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Education</option>
                        <option value="10th Pass">10th Pass</option>
                        <option value="12th Pass">12th Pass</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Graduate">Graduate</option>
                        <option value="Post Graduate">Post Graduate</option>
                        <option value="PhD">PhD</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        Gender
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={formData.gender === 'Male'}
                            onChange={handleInputChange}
                            className="mr-2"
                            required
                          />
                          Male
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={formData.gender === 'Female'}
                            onChange={handleInputChange}
                            className="mr-2"
                            required
                          />
                          Female
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="gender"
                            value="Other"
                            checked={formData.gender === 'Other'}
                            onChange={handleInputChange}
                            className="mr-2"
                            required
                          />
                          Other
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="region" className="block text-sm font-medium text-neutral-700 mb-1">
                        Region (State/City)
                      </label>
                      <select
                        id="region"
                        name="region"
                        className="input w-full"
                        value={formData.region}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Region</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Kolkata">Kolkata</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Pune">Pune</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                        <option value="Jaipur">Jaipur</option>
                        <option value="Lucknow">Lucknow</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button type="submit" className="btn btn-primary">
                      <Save size={18} className="mr-2" /> Save Changes
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-ghost"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-500">Age</h3>
                    <p className="mt-1">{user.age || 'Not specified'}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-neutral-500">Education</h3>
                    <p className="mt-1">{user.education || 'Not specified'}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-neutral-500">Gender</h3>
                    <p className="mt-1">{user.gender || 'Not specified'}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-neutral-500">Region</h3>
                    <p className="mt-1">{user.region || 'Not specified'}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">Personalized Recommendations</h2>
            <p className="text-neutral-600 mb-4">
              Based on your profile, we recommend these jobs for you:
            </p>
            
            <div className="space-y-4">
              {personalizedJobs.slice(0, 3).map(job => (
                <div key={job.id} className="card p-4">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium text-lg">
                        <a href={`/jobs/${job.id}`} className="hover:text-primary">
                          {job.title}
                        </a>
                      </h3>
                      <p className="text-neutral-600">{job.organization}</p>
                      <div className="flex items-center text-sm text-neutral-500 mt-1">
                        <CheckCircle size={14} className="mr-1 text-success" />
                        Matches your {user.education} qualification
                      </div>
                    </div>
                    <a href={`/jobs/${job.id}`} className="btn btn-primary text-xs py-1 px-3">
                      View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <div>
          <div className="card mb-6">
            <div className="p-5">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/notifications" className="flex items-center p-2 hover:bg-neutral-100 rounded-md">
                    <Bell size={18} className="mr-3 text-primary" />
                    <span>Notifications</span>
                  </a>
                </li>
                <li>
                  <a href="/saved-jobs" className="flex items-center p-2 hover:bg-neutral-100 rounded-md">
                    <BookmarkCheck size={18} className="mr-3 text-primary" />
                    <span>Saved Jobs</span>
                  </a>
                </li>
                <li>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center p-2 w-full text-left hover:bg-neutral-100 rounded-md text-error"
                  >
                    <LogOut size={18} className="mr-3" />
                    <span>Logout</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="card bg-primary-light border-none">
            <div className="p-5">
              <h3 className="font-semibold mb-3">Profile Completion</h3>
              <div className="w-full bg-white rounded-full h-2.5 mb-3">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <p className="text-sm text-neutral-700">
                Your profile is 80% complete. Add more details to get better job recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;