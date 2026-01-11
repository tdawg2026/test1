'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import WebApp from '@twa-dev/sdk';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface TelegramContextType {
  user: TelegramUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: () => void;
  signOut: () => void;
}

const TelegramContext = createContext<TelegramContextType | undefined>(undefined);

export function TelegramProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize Telegram Web App SDK
    if (typeof window !== 'undefined') {
      try {
        // Check if we're in a Telegram WebApp environment
        const tg = (window as any).Telegram?.WebApp;
        
        if (tg) {
          // Initialize Telegram WebApp
          WebApp.ready();
          WebApp.expand();

          // Try to get user from initDataUnsafe (this is the unsafe but easier way)
          const initDataUnsafe = WebApp.initDataUnsafe;
          if (initDataUnsafe?.user) {
            const telegramUser = {
              id: initDataUnsafe.user.id,
              first_name: initDataUnsafe.user.first_name || '',
              last_name: initDataUnsafe.user.last_name,
              username: initDataUnsafe.user.username,
              photo_url: initDataUnsafe.user.photo_url,
            };
            setUser(telegramUser);
            setIsAuthenticated(true);
            
            // Store in localStorage for persistence
            localStorage.setItem('telegram_user', JSON.stringify(telegramUser));
          } else {
            // Check localStorage for existing session
            const storedUser = localStorage.getItem('telegram_user');
            if (storedUser) {
              setUser(JSON.parse(storedUser));
              setIsAuthenticated(true);
            }
          }
        } else {
          // Not in Telegram environment, check localStorage for dev/testing
          const storedUser = localStorage.getItem('telegram_user');
          if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
          }
        }
      } catch (error) {
        console.error('Error initializing Telegram SDK:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, []);

  const signIn = () => {
    // In a real Telegram WebApp, this would trigger Telegram's auth
    // For demo purposes, we'll use mock data if not in Telegram environment
    if (typeof window !== 'undefined') {
      const tg = (window as any).Telegram?.WebApp;
      
      if (tg) {
        // Try to get user from Telegram WebApp
        const initDataUnsafe = WebApp.initDataUnsafe;
        if (initDataUnsafe?.user) {
          const telegramUser = {
            id: initDataUnsafe.user.id,
            first_name: initDataUnsafe.user.first_name || '',
            last_name: initDataUnsafe.user.last_name,
            username: initDataUnsafe.user.username,
            photo_url: initDataUnsafe.user.photo_url,
          };
          setUser(telegramUser);
          setIsAuthenticated(true);
          localStorage.setItem('telegram_user', JSON.stringify(telegramUser));
          return;
        }
      }
      
      // Demo mode - create mock user for testing outside Telegram
      const mockUser = {
        id: Math.floor(Math.random() * 1000000),
        first_name: 'Demo',
        last_name: 'User',
        username: 'demo_user',
      };
      setUser(mockUser);
      setIsAuthenticated(true);
      localStorage.setItem('telegram_user', JSON.stringify(mockUser));
    }
  };

  const signOut = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('telegram_user');
    localStorage.removeItem('wallet_connected');
    localStorage.removeItem('wallet_address');
  };

  return (
    <TelegramContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </TelegramContext.Provider>
  );
}

export function useTelegram() {
  const context = useContext(TelegramContext);
  if (context === undefined) {
    throw new Error('useTelegram must be used within a TelegramProvider');
  }
  return context;
}
