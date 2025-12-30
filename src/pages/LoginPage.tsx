import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Key } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const LoginPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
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
        // Log the user in
        login({
          id: '1',
          phone,
          age: 25,
          education: 'Graduate',
          gender: 'Male',
          region: 'Delhi'
        });
        navigate('/');
      } else {
        setError('Invalid OTP. Please try again.');
      }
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
            <Key size={24} className="text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900">
            {step === 1 ? 'Login with Mobile Number' : 'Verify OTP'}
          </h1>
          <p className="text-neutral-600 text-sm mt-2">
            {step === 1 
              ? 'Enter your mobile number to receive an OTP'
              : `We've sent a verification code to ${phone}`
            }
          </p>
        </div>
        
        {error && (
          <div className="bg-error-light text-error p-3 rounded-md mb-4 text-sm">
            {error}
          </div>
        )}
        
        {step === 1 ? (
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
        ) : (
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
              {loading ? 'Verifying...' : 'Verify & Login'}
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
      </div>
      
      <p className="text-center mt-6 text-neutral-600 text-sm">
        Don't have an account? <Link to="/signup" className="text-primary hover:text-primary-dark font-medium">Sign Up</Link>
      </p>
    </div>
  );
};

export default LoginPage;