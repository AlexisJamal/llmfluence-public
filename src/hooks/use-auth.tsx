import { useState, useEffect, createContext, useContext } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { apiService } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  credits: number | null;
  plan: 'free' | 'pro' | 'business' | null;
  signOut: () => Promise<void>;
  login: (email: string, password: string) => Promise<{ error?: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error?: Error | null }>;
  loginWithGoogle: () => Promise<{ error?: Error | null }>;
  refreshCredits: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [credits, setCredits] = useState<number | null>(null);
  const [plan, setPlan] = useState<'free' | 'pro' | 'business' | null>(null);

  useEffect(() => {
    // Get initial session - NO backend call here
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      
      // If user is already logged in, get their credits
      if (session?.user && session?.access_token) {
        try {
          const response = await apiService.auth.login(session.access_token);
          setCredits(response.user.credits);
          setPlan(response.user.plan);
        } catch (error) {
          console.warn('Failed to fetch user data on initialization:', error);
        }
      }
      
      setLoading(false);
    };

    getSession();

    // Listen for auth changes - NO backend calls here (happens on refresh too)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.email);
        
        if (event === 'SIGNED_IN' && session?.user && session?.access_token) {
          try {
            const response = await apiService.auth.login(session.access_token);
            setCredits(response.user.credits);
            setPlan(response.user.plan);
          } catch (backendError) {
            console.warn('Backend sync failed', backendError);
          }
          setUser(session.user);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setCredits(null);
          setPlan(null);
        } else {
          setUser(session?.user ?? null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // Function to refresh credits from backend
  const refreshCredits = async () => {
    if (!user) {
      setCredits(null);
      return;
    }
    
    try {
      const response = await apiService.credits.get();
      setCredits(response.credits);
    } catch (error) {
      console.warn('Failed to fetch credits:', error);
      // Keep existing credits if fetch fails
    }
  };

  // Optimized login function - validates with backend ONLY on explicit login
  const login = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { error };
      }

      if (data.session?.access_token) {
        // Validate with backend ONLY on explicit login action
        try {
          const response = await apiService.auth.login(data.session.access_token);
          setCredits(response.user.credits);
          setPlan(response.user.plan);
        } catch (backendError) {
          console.warn('Backend sync failed during login:', backendError);
          // Don't fail the login if backend sync fails
        }
      }

      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  // Optimized signup function
  const signUp = async (email: string, password: string) => {
    try {
      
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
        },
      });

      return { error };
    } catch (error) {
      return { error };
    }
  };

  // Optimized Google login
  const loginWithGoogle = async () => {
    try {
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });

      return { error };
    } catch (error) {
      return { error };
    }
  };

  // Optimized sign out
  const signOut = async () => {
    try {
      // Call backend logout before Supabase signOut
      try {
        await apiService.auth.logout();
      } catch (error) {
        console.warn('Backend logout failed:', error);
        // Continue with Supabase logout even if backend fails
      }

      const { error } = await supabase.auth.signOut();
      if (error) {
        console.warn('Supabase signOut failed:', error.message);
      }
      
      // Clear credits and plan on sign out
      setCredits(null);
      setPlan(null);
    } catch (error) {
      console.warn('Failed to sign out:', error);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    credits,
    plan,
    signOut,
    login,
    signUp,
    loginWithGoogle,
    refreshCredits,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 