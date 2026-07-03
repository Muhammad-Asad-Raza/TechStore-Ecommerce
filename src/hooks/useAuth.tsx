import React, { createContext, useContext, useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { api } from '../services/api';

interface User {
  _id: string;
  name?: string;
  full_name?: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
}

interface AuthContextType {
  user: User | null;
  profile: User | null; // Profile is now the same as User based on API response
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, phone?: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('droptech_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, fullName: string, phone: string = "+1 555 0100") => {
    setLoading(true);
    try {
      const data = await api.signup({ name: fullName, email, password, phone });
      
      toast({
        title: "Registration Successful",
        description: data.message || "Please sign in with your new account.",
      });

      // Redirect to sign in as per requirement
      window.location.href = '/auth';
      return { error: null };
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: err.message || "An error occurred during signup.",
      });
      return { error: err };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Special Hardcoded Admin Check
      if (email === "AsadRaza123@example.com" && password === "Asad12345") {
        const adminUser: User = {
          _id: "admin-master-id",
          name: "Asad Raza",
          full_name: "Asad Raza",
          email: email,
          phone: "+1 555 1337",
          role: "admin",
        };
        localStorage.setItem('droptech_user', JSON.stringify(adminUser));
        setUser(adminUser);
        toast({
          title: "Admin Access Granted",
          description: "Welcome back, Lead Architect Asad.",
        });
        window.location.href = '/';
        return { error: null };
      }

      // Normal Backend Login for Customers
      const data = await api.login({ email, password });
      
      const userData = {
        ...data.user,
        token: data.token
      };

      localStorage.setItem('droptech_user', JSON.stringify(userData));
      setUser(userData);

      toast({
        title: "Welcome back!",
        description: data.message || "Logged in successfully.",
      });

      window.location.href = '/';
      return { error: null };
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: err.message || "Invalid credentials.",
      });
      return { error: err };
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    toast({
      title: "Google Sign In",
      description: "Google authentication is currently being integrated with the new API.",
    });
  };

  const signOut = async () => {
    localStorage.removeItem('droptech_user');
    setUser(null);
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
    window.location.href = '/auth';
  };

  const isAdmin = user?.role === 'admin';

  const value = {
    user,
    profile: user, // Use the same user object for profile
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
