import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Crown, Check, Loader2, CreditCard, Calendar, AlertTriangle, User, Settings, Shield } from "lucide-react";
import { useStripe } from "@/hooks/use-stripe";
import { useAuth } from "@/hooks/use-auth";
import type { SubscriptionResponse } from "@/lib/api";
import type { User as SupabaseUser } from "@supabase/supabase-js";

const SubscriptionStatus = ({ 
  subscriptionInfo, 
  openCustomerPortal, 
  loading 
}: { 
  subscriptionInfo: SubscriptionResponse | null;
  openCustomerPortal: () => void;
  loading: boolean;
}) => {
  if (!subscriptionInfo?.hasSubscription || !subscriptionInfo?.subscription) {
    return (
      <Card className="border-dashed border-2 border-muted-foreground/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            No Active Subscription
          </CardTitle>
          <CardDescription>
            You don't have an active subscription. Upgrade to access premium features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={() => window.location.href = '/pricing'}
            className="w-full"
            variant="outline"
          >
            View Plans
          </Button>
        </CardContent>
      </Card>
    );
  }

  const subscription = subscriptionInfo.subscription;
  const isCanceled = subscription.effectiveStatus === 'canceled';

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Current Subscription
        </CardTitle>
        <CardDescription>
          Manage your subscription and billing information
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Plan</p>
            <p className="font-semibold capitalize">{subscription.plan}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Billing</p>
            <p className="font-semibold capitalize">{subscription.billingPeriod === 'monthly' ? 'Monthly' : 'Annual'}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Status</p>
            <p className="font-semibold capitalize">
              {subscription.status === 'active' ? 'Active' : 
               subscription.status === 'canceled' ? 'Canceled' :
               subscription.status === 'past_due' ? 'Past Due' :
               subscription.status === 'unpaid' ? 'Unpaid' : subscription.status}
            </p>
          </div>
        </div>
        
        {!isCanceled && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Next renewal: {subscription.renewalDate}</span>
          </div>
        )}

        {isCanceled && subscription.cancellationInfo && (
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              {subscription.cancellationInfo.message}
            </AlertDescription>
          </Alert>
        )}

        <Button 
          onClick={openCustomerPortal}
          className="w-full"
          variant="outline"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading...
            </>
          ) : (
            'Manage Subscription'
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

const UserInfo = ({ user, credits }: { user: SupabaseUser | null; credits: number | null }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Account Information
        </CardTitle>
        <CardDescription>
          Your account details and preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Email</p>
          <p className="font-semibold">{user?.email}</p>
        </div>
        
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Available Credits</p>
          <p className="font-semibold text-primary">
            {credits === -1 ? 'Unlimited' : credits} credits
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

const Account = () => {
  const { 
    loading, 
    subscriptionLoading,
    subscriptionInfo,
    openCustomerPortal,
    isAuthenticated,
    currentPlan 
  } = useStripe();
  const { user, credits } = useAuth();

  // Show loading state while fetching subscription info
  if (subscriptionLoading && isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading account information...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Authentication Required</h1>
          <p className="text-muted-foreground mb-4">Please log in to access your account.</p>
          <Button onClick={() => window.location.href = '/auth'}>
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            My Account
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage your account settings, subscription, and billing information.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* User Information */}
          <UserInfo user={user} credits={credits} />

          {/* Subscription Status */}
          <SubscriptionStatus 
            subscriptionInfo={subscriptionInfo} 
            openCustomerPortal={openCustomerPortal}
            loading={loading}
          />

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription>
                Common actions and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-start gap-2"
                  onClick={() => window.location.href = '/pricing'}
                >
                  <Crown className="h-5 w-5" />
                  <div className="text-left">
                    <p className="font-semibold">View Plans</p>
                    <p className="text-sm text-muted-foreground">Compare and upgrade your plan</p>
                  </div>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="h-auto p-4 flex flex-col items-start gap-2"
                  onClick={() => window.location.href = '/history'}
                >
                  <Calendar className="h-5 w-5" />
                  <div className="text-left">
                    <p className="font-semibold">Analysis History</p>
                    <p className="text-sm text-muted-foreground">View your past analyses</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Account; 