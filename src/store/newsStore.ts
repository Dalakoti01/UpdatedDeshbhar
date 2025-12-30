import { create } from 'zustand';
import { mockNews } from '../data/mockData';

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: string;
  imageUrl: string;
  source: string;
  url: string;
};

interface NewsState {
  news: NewsItem[];
  latestNews: NewsItem[];
  loading: boolean;
  error: string | null;
  fetchNews: () => Promise<void>;
  fetchLatestNews: () => Promise<void>;
}

export const useNewsStore = create<NewsState>((set, get) => ({
  news: mockNews,
  latestNews: mockNews.slice(0, 5),
  loading: false,
  error: null,
  
  fetchNews: async () => {
    set({ loading: true, error: null });
    try {
      // Using mock data directly
      set({ 
        news: mockNews, 
        loading: false 
      });
    } catch (error) {
      set({ 
        error: 'Failed to fetch news. Please try again later.', 
        loading: false 
      });
    }
  },
  
  fetchLatestNews: async () => {
    set({ loading: true, error: null });
    try {
      // Get the 5 most recent news items from mock data
      const latest = mockNews
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);
      
      set({ 
        latestNews: latest, 
        loading: false 
      });
    } catch (error) {
      set({ 
        error: 'Failed to fetch latest news. Please try again later.', 
        loading: false 
      });
    }
  }
}));