import axios from 'axios';

const RAPID_API_KEY = 'cd086e0e3emshd0d74a67737108dp15516fjsnd17b0a9740fb';
const RAPID_API_HOST = 'sarkari-result-api.p.rapidapi.com';

// Update interval to 2 days
const FETCH_INTERVAL = 2 * 24 * 60 * 60 * 1000; // 2 days in milliseconds

// Track request counts
let requestCount = 0;
let lastRequestTime = Date.now();
const HOURLY_LIMIT = 1000;
const COOLDOWN_PERIOD = 60 * 60 * 1000; // 1 hour in milliseconds

// Track last successful fetch time for each endpoint
const lastFetchTimes = {
  jobs: 0,
  results: 0
};

const api = axios.create({
  baseURL: 'https://sarkari-result-api.p.rapidapi.com',
  headers: {
    'X-RapidAPI-Key': RAPID_API_KEY,
    'X-RapidAPI-Host': RAPID_API_HOST,
  },
});

// Check if we can make a request
const canMakeRequest = () => {
  const now = Date.now();
  
  // Reset counter if an hour has passed
  if (now - lastRequestTime >= COOLDOWN_PERIOD) {
    requestCount = 0;
    lastRequestTime = now;
    return true;
  }
  
  // Check if we're within limits
  return requestCount < HOURLY_LIMIT;
};

// Add request interceptor to handle rate limits
api.interceptors.request.use(
  config => {
    if (!canMakeRequest()) {
      return Promise.reject(new Error('RATE_LIMIT_REACHED'));
    }
    requestCount++;
    return config;
  },
  error => Promise.reject(error)
);

// Add response interceptor to handle errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 429) {
      return Promise.reject(new Error('RATE_LIMIT_REACHED'));
    }
    return Promise.reject(error);
  }
);

export const fetchLatestJobs = async () => {
  const response = await api.get('/latest-jobs');
  lastFetchTimes.jobs = Date.now();
  return response.data;
};

export const fetchLatestResults = async () => {
  const response = await api.get('/latest-results');
  lastFetchTimes.results = Date.now();
  return response.data;
};

export const shouldFetchData = (endpoint: 'jobs' | 'results') => {
  const now = Date.now();
  const lastFetch = lastFetchTimes[endpoint];
  
  if (now - lastFetch >= FETCH_INTERVAL) {
    return true;
  }
  return false;
};