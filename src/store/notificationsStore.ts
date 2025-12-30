import { create } from 'zustand';
import { mockNotifications } from '../data/mockData';

export type Notification = {
  id: string;
  title: string;
  message: string;
  type: 'job' | 'result' | 'admitCard' | 'system';
  date: string;
  isRead: boolean;
  link?: string;
};

interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}

export const useNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
  
  fetchNotifications: async () => {
    set({ loading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      set({ 
        notifications: mockNotifications,
        unreadCount: mockNotifications.filter(n => !n.isRead).length,
        loading: false
      });
    } catch (error) {
      set({ 
        error: 'Failed to fetch notifications. Please try again later.', 
        loading: false 
      });
    }
  },
  
  markAsRead: (id) => {
    set(state => {
      const updatedNotifications = state.notifications.map(notification => 
        notification.id === id ? { ...notification, isRead: true } : notification
      );
      
      return {
        notifications: updatedNotifications,
        unreadCount: updatedNotifications.filter(n => !n.isRead).length
      };
    });
  },
  
  markAllAsRead: () => {
    set(state => ({
      notifications: state.notifications.map(notification => ({ 
        ...notification, 
        isRead: true 
      })),
      unreadCount: 0
    }));
  }
}));