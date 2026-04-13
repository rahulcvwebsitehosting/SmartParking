
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { api } from '../apiService';

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (identifier: string, password?: string) => User | null;
  logout: () => void;
  signup: (userData: Partial<User>) => User;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const user = api.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const login = (identifier: string, password?: string) => {
    const user = api.login(identifier, password);
    if (user) {
      setCurrentUser(user);
    }
    return user;
  };

  const logout = () => {
    api.logout();
    setCurrentUser(null);
  };

  const signup = (userData: Partial<User>) => {
    const newUser = api.register(userData);
    // Auto login after signup
    api.login(newUser.email, newUser.password);
    setCurrentUser(newUser);
    return newUser;
  };

  const isAuthenticated = !!currentUser;

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
