import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, User, Check } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const SignUpPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [age, setAge] = useState('');
  const [education, setEducation] = useState('');
  const [gender, setGender] = useState('');
  const [region, setRegion] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!phone || phone.length !== 10 || !/^\d+$/.test(phone)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    
    setLoading(true);
    
    // Simulate OTP sending
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!otp || otp.length !== 6 || !/^\d+$/.test(otp)) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    
    setLoading(true);
    
    // Simulate OTP verification
    setTimeout(() => {
      setLoading(false);
      
      // For demo, we're using 123456 as the valid OTP
      if (otp === '123456') {
        setStep(3);
      } else {
        setError('Invalid OTP. Please try again.');
      }
    }, 1500);
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!age || !education || !gender || !region) {
      setError('Please fill all the fields');
      return;
    }
    
    setLoading(true);
    
    // Simulate account creation
    setTimeout(() => {
      setLoading(false);
      
      // Create user account
      login({
        id: Date.now().toString(),
        phone,
        age: parseInt(age),
        education,
        gender,
        region
      });
      
      navigate('/');
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="mb-6">
        <Link to="/" className="text-neutral-600 hover:text-primary flex items-center text-sm">
          <ChevronLeft size={16} className="mr-1" /> Back to Home
        </Link>
      </div>
      
      <div className="card p-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-light rounded-full mb-4">
            <User size={24} className="text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900">
            {step === 1 ? 'Create Account' : 
             step === 2 ? 'Verify OTP' : 
             'Complete Your Profile'}
          </h1>
          <p className="text-neutral-600 text-sm mt-2">
            {step === 1 
              ? 'Sign up to get personalized job recommendations'
              : step === 2
              ? `We've sent a verification code to ${phone}`
              : 'Tell us about yourself for better recommendations'
            }
          </p>
        </div>
        
        {/* Progress steps */}
        <div className="flex items-center justify-center mb-6">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 1 ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-400'}`}>
            {step > 1 ? <Check size={16} /> : '1'}
          </div>
          <div className={`w-16 h-1 mr-2 ${step >= 2 ? 'bg-primary' : 'bg-neutral-200'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 2 ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-400'}`}>
            {step > 2 ? <Check size={16} /> : '2'}
          </div>
          <div className={`w-16 h-1 mr-2 ${step >= 3 ? 'bg-primary' : 'bg-neutral-200'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-400'}`}>
            3
          </div>
        </div>
        
        {error && (
          <div className="bg-error-light text-error p-3 rounded-md mb-4 text-sm">
            {error}
          </div>
        )}
        
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <div className="mb-4">
              <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                id="phone"
                className="input w-full"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        )}
        
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <div className="mb-6">
              <label htmlFor="otp" className="block text-sm font-medium text-neutral-700 mb-1">
                Enter OTP
              </label>
              <input
                type="text"
                id="otp"
                className="input w-full text-center tracking-widest text-lg"
                placeholder="• • • • • •"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                pattern="[0-9]{6}"
                maxLength={6}
                required
              />
              <p className="text-sm text-neutral-500 mt-2">
                For demo purposes, use OTP: 123456
              </p>
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary w-full mb-3"
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            
            <button 
              type="button" 
              className="btn btn-ghost w-full text-sm"
              onClick={() => setStep(1)}
              disabled={loading}
            >
              Change Mobile Number
            </button>
          </form>
        )}
        
        {step === 3 && (
          <form onSubmit={handleProfileSubmit}>
            <div className="mb-4">
              <label htmlFor="age" className="block text-sm font-medium text-neutral-700 mb-1">
                Age
              </label>
              <input
                type="number"
                id="age"
                className="input w-full"
                placeholder="Enter your age"
                min="18"
                max="100"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="education" className="block text-sm font-medium text-neutral-700 mb-1">
                Education Qualification
              </label>
              <select
                id="education"
                className="input w-full"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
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
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Gender
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={gender === 'Male'}
                    onChange={() => setGender('Male')}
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
                    checked={gender === 'Female'}
                    onChange={() => setGender('Female')}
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
                    checked={gender === 'Other'}
                    onChange={() => setGender('Other')}
                    className="mr-2"
                    required
                  />
                  Other
                </label>
              </div>
            </div>
            
            <div className="mb-6">
              <label htmlFor="region" className="block text-sm font-medium text-neutral-700 mb-1">
                Region (State/City)
              </label>
              <select
                id="region"
                className="input w-full"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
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
            
            <button 
              type="submit" 
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Complete Sign Up'}
            </button>
          </form>
        )}
      </div>
      
      <p className="text-center mt-6 text-neutral-600 text-sm">
        Already have an account? <Link to="/login" className="text-primary hover:text-primary-dark font-medium">Login</Link>
      </p>
    </div>
  );
};

export default SignUpPage;