import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, setCurrentUser, createUser, loginUser, updateUser, initializeStorage, type User } from '@/lib/localStorage';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, name: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeStorage();
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const signUp = async (email: string, name: string, password: string) => {
    const newUser = createUser(email, name, password);
    setCurrentUser(newUser.id);
    setUser(newUser);
  };

  const signIn = async (email: string, password: string) => {
    const foundUser = loginUser(email, password);
    if (!foundUser) {
      throw new Error('Invalid credentials');
    }
    setCurrentUser(foundUser.id);
    setUser(foundUser);
  };

  const signInWithGoogle = async () => {
    // Mock Google sign-in
    const mockEmail = `user${Date.now()}@gmail.com`;
    const mockName = 'Google User';
    const newUser = createUser(mockEmail, mockName, 'google-auth');
    setCurrentUser(newUser.id);
    setUser(newUser);
  };

  const signOut = () => {
    setCurrentUser(null);
    setUser(null);
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (user) {
      updateUser(user.id, updates);
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signInWithGoogle, signOut, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};