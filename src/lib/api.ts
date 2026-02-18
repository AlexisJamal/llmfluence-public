import { supabase } from '@/integrations/supabase/client';

const API_BASE_URL = 'https://llmfluence.onrender.com/api';

// Types based on API documentation
export interface AnalysisRequest {
  url: string;
}

export interface AnalysisResponse {
  success: boolean;
  sessionId: string;
  url: string;
  status: 'pending' | 'analyzing' | 'completed' | 'failed';
  message: string;
}

export interface AnalysisDetails {
  sessionId: string;
  status: 'pending' | 'analyzing' | 'completed' | 'failed';
  url: string;
  brand?: string;
  category?: string;
  // Nouvelles propriétés pour le polling progressif
  progress?: number; // Pourcentage de progression (0-100)
  message?: string; // Message descriptif de l'étape actuelle
  analysis?: {
    score: number;
    totalLLMs: number;
    is_free?: boolean;
    competitors: Record<string, number>;
    llmResults: Record<string, {
      displayName: string;
      provider: string;
      score: number;
      is_known: boolean;
      is_top10: boolean;
      is_coherent: boolean;
    }>;
  };
  createdAt: string;
  completedAt?: string;
  failedAt?: string;
  error?: string;
}

export interface HistoryItem {
  session_id: string;
  url: string;
  brand: string;
  category: string;
  status: 'pending' | 'analyzing' | 'completed' | 'failed';
  overall_score: number;
  created_at: string;
  updated_at: string;
}

export interface HistoryResponse {
  analyses: HistoryItem[];
  pagination: {
    currentPage: number;
    limit: number;
    hasMore: boolean;
  };
}

export interface UserInfo {
  uid: string;
  email: string;
  displayName: string;
  credits: number;
  plan: 'free' | 'pro' | 'business';
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: UserInfo;
}

export interface CreditsResponse {
  credits: number;
}

export interface AddCreditsRequest {
  amount: number;
}

export interface AddCreditsResponse {
  credits: number;
  message: string;
}

export interface InsufficientCreditsError extends Error {
  code: 402;
  requiredCredits?: number;
}

export interface AppInfo {
  name: string;
  description: string;
  version: string;
  endpoints: Record<string, string>;
  supportedLLMs: Array<{
    name: string;
    provider: string;
  }>;
}

// Stripe types
export interface CreateCheckoutSessionRequest {
  plan: 'pro' | 'business';
  billing: 'monthly' | 'annual';
}

export interface CreateCheckoutSessionResponse {
  sessionUrl: string;
  sessionId: string;
}

export interface StripeError {
  message: string;
  code?: string;
}

// New subscription management types
export interface SubscriptionInfo {
  id: string;
  status: 'active' | 'canceled' | 'past_due' | 'unpaid';
  plan: 'pro' | 'business';
  billingPeriod: 'monthly' | 'annual';
  effectiveStatus: 'active' | 'canceled';
  currentPeriodEnd: string;
  renewalDate: string;
  cancelAtPeriodEnd: boolean;
  cancellationInfo?: {
    willCancelAt: string;
    message: string;
  };
}

export interface SubscriptionResponse {
  hasSubscription: boolean;
  subscription?: SubscriptionInfo;
}

export interface CustomerPortalResponse {
  portalUrl: string;
}

// Helper function to get auth token
const getAuthToken = async (): Promise<string | null> => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token || null;
};

// Helper function to make authenticated API calls
const apiCall = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = await getAuthToken();
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    
    // Special handling for 402 Payment Required (insufficient credits)
    if (response.status === 402) {
      const error = new Error(errorData.message || "Insufficient credits") as InsufficientCreditsError;
      error.code = 402;
      error.requiredCredits = errorData.requiredCredits;
      throw error;
    }
    
    throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json();
};

// API Service
export const apiService = {
  // Health check
  health: async () => {
    return apiCall<{ status: string; timestamp: string; uptime: number }>('/health');
  },

  // App info
  appInfo: async () => {
    return apiCall<AppInfo>('/app/info');
  },

  // Authentication
  auth: {
    login: async (token: string) => {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ token }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return response.json();
    },

    me: async () => {
      return apiCall<{ user: UserInfo }>('/auth/me');
    },

    logout: async () => {
      return apiCall<{ success: boolean; message: string }>('/auth/logout', {
        method: 'POST',
      });
    },
  },

  // Analysis
  analysis: {
    start: async (url: string) => {
      return apiCall<AnalysisResponse>('/analyze', {
        method: 'POST',
        body: JSON.stringify({ url }),
      });
    },

    getById: async (sessionId: string) => {
      const result = await apiCall<AnalysisDetails>(`/analysis/${sessionId}`);
      
      // Debug temporaire pour vérifier la réponse de l'API
      console.log('🌐 Debug API Response:', {
        sessionId,
        status: result.status,
        hasAnalysis: !!result.analysis,
        isFree: result.analysis?.is_free,
        rawResponse: result
      });
      
      return result;
    },

    // Helper function for polling
    pollUntilComplete: async (
      sessionId: string,
      onUpdate?: (data: AnalysisDetails) => void,
      interval = 2000
    ): Promise<AnalysisDetails> => {
      return new Promise((resolve, reject) => {
        const poll = async () => {
          try {
            const data = await apiService.analysis.getById(sessionId);
            
            if (onUpdate) {
              onUpdate(data);
            }

            if (data.status === 'completed' || data.status === 'failed') {
              resolve(data);
            } else {
              setTimeout(poll, interval);
            }
          } catch (error) {
            reject(error);
          }
        };

        poll();
      });
    },
  },

  // Credits
  credits: {
    get: async () => {
      return apiCall<CreditsResponse>('/credits');
    },

    add: async (amount: number) => {
      return apiCall<AddCreditsResponse>('/credits/add', {
        method: 'POST',
        body: JSON.stringify({ amount }),
      });
    },
  },

  // History
  history: async (page = 1, limit = 20) => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    return apiCall<HistoryResponse>(`/history?${params}`);
  },

  // Stripe
  stripe: {
    createCheckoutSession: async (plan: 'pro' | 'business', billing: 'monthly' | 'annual') => {
      return apiCall<CreateCheckoutSessionResponse>('/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({ plan, billing }),
      });
    },

    // New subscription management endpoints
    getSubscription: async () => {
      return apiCall<SubscriptionResponse>('/subscription');
    },

    createPortalSession: async () => {
      return apiCall<CustomerPortalResponse>('/create-portal-session', {
        method: 'POST',
      });
    },
  },
}; 