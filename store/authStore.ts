import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { login, register } from '@/lib/api';
import { initSocket, disconnectSocket } from '@/lib/socket';

interface User {
  _id: string;
  username: string;
  email: string;
  avatar: string;
  status: string;
  bio?: string;
  followers?: string[];
  following?: string[];
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const response = await login({ email, password });
          const { token, user } = response.data;
          localStorage.setItem('token', token);
          initSocket(token);
          set({ user, token, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      register: async (username, email, password) => {
        set({ isLoading: true });
        try {
          const response = await register({ username, email, password });
          const { token, user } = response.data;
          localStorage.setItem('token', token);
          initSocket(token);
          set({ user, token, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      logout: () => {
        localStorage.removeItem('token');
        disconnectSocket();
        set({ user: null, token: null });
      },
      
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage',
    }
  )
);