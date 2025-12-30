import { create } from 'zustand';

type User = {
  id: string;
  phone: string;
  age?: number;
  education?: string;
  gender?: string;
  region?: string;
};

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (profile: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,
  login: (user) => set({ isLoggedIn: true, user }),
  logout: () => set({ isLoggedIn: false, user: null }),
  updateProfile: (profile) => 
    set((state) => ({ 
      user: state.user ? { ...state.user, ...profile } : null 
    })),
}));