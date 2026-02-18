import { useState, useEffect } from 'react';
import { useAuth } from './use-auth';
import { apiService } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import type { SubscriptionResponse } from '@/lib/api';

export const useStripe = () => {
  const [loading, setLoading] = useState(false);
  const [subscriptionInfo, setSubscriptionInfo] = useState<SubscriptionResponse | null>(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(true);
  const { user, isAuthenticated, plan, refreshCredits } = useAuth();
  const { toast } = useToast();

  // Fetch subscription info on mount and when user changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchSubscriptionInfo();
    } else {
      setSubscriptionInfo(null);
      setSubscriptionLoading(false);
    }
  }, [isAuthenticated]);

  // Vérifier si l'utilisateur revient d'un paiement Stripe
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    const canceled = urlParams.get('canceled');
    
    if (sessionId) {
      // Nettoyer l'URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
      
      // Afficher un message de succès
      toast({
        title: "Payment Successful!",
        description: "Your subscription has been activated successfully.",
        variant: "default",
      });
      
      // Rafraîchir les informations utilisateur et abonnement
      refreshCredits();
      fetchSubscriptionInfo();
    } else if (canceled) {
      // Nettoyer l'URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
      
      // Afficher un message d'annulation
      toast({
        title: "Payment Cancelled",
        description: "Your payment has been cancelled. You can try again at any time.",
        variant: "destructive",
      });
    }
  }, [toast, refreshCredits]);

  const fetchSubscriptionInfo = async () => {
    if (!isAuthenticated) return;
    
    setSubscriptionLoading(true);
    try {
      const data = await apiService.stripe.getSubscription();
      setSubscriptionInfo(data);
    } catch (error) {
      console.error('Error fetching subscription info:', error);
      setSubscriptionInfo(null);
    } finally {
      setSubscriptionLoading(false);
    }
  };

  const openCustomerPortal = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to manage your subscription.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.stripe.createPortalSession();
      window.location.href = response.portalUrl;
    } catch (error) {
      console.error('Error opening customer portal:', error);
      
      let errorMessage = "An error occurred while opening the customer portal.";
      
      if (error instanceof Error) {
        if (error.message.includes('401')) {
          errorMessage = "Session expired. Please log in again.";
        } else if (error.message.includes('403')) {
          errorMessage = "Access denied. Please check your permissions.";
        } else {
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createCheckoutSession = async (planType: 'pro' | 'business', billing: 'monthly' | 'annual') => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to subscribe to a plan.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      const response = await apiService.stripe.createCheckoutSession(planType, billing);
      
      // Rediriger vers Stripe Checkout
      window.location.href = response.sessionUrl;
    } catch (error) {
      console.error('Erreur lors de la création de la session de paiement:', error);
      
      let errorMessage = "An error occurred while creating the payment session.";
      
      if (error instanceof Error) {
        if (error.message.includes('insufficient')) {
          errorMessage = "Insufficient credits for this operation.";
        } else if (error.message.includes('network')) {
          errorMessage = "Connection error. Please try again.";
        } else if (error.message.includes('401')) {
          errorMessage = "Session expired. Please log in again.";
        } else if (error.message.includes('403')) {
          errorMessage = "Access denied. Please check your permissions.";
        } else {
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getPlanDisplayName = (planType: 'pro' | 'business') => {
    return planType === 'pro' ? 'Pro' : 'Business';
  };

  const getBillingDisplayName = (billing: 'monthly' | 'annual') => {
    return billing === 'monthly' ? 'monthly' : 'annual';
  };

  const isCurrentPlan = (planType: 'pro' | 'business') => {
    return plan === planType;
  };

  const getPlanButtonText = (planType: 'pro' | 'business') => {
    if (isCurrentPlan(planType)) {
      return 'Current Plan';
    }
    return plan === 'free' ? 'Upgrade' : 'Change Plan';
  };

  const isPlanDisabled = (planType: 'pro' | 'business') => {
    return isCurrentPlan(planType) || loading;
  };

  return {
    loading,
    subscriptionLoading,
    subscriptionInfo,
    createCheckoutSession,
    openCustomerPortal,
    fetchSubscriptionInfo,
    getPlanDisplayName,
    getBillingDisplayName,
    isCurrentPlan,
    getPlanButtonText,
    isPlanDisabled,
    isAuthenticated,
    currentPlan: plan,
  };
}; 