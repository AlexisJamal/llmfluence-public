import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStripe } from '@/hooks/use-stripe';
import { useAuth } from '@/hooks/use-auth';

export const StripeDebug = () => {
  const [testMode, setTestMode] = useState(false);
  const { createCheckoutSession, loading, isAuthenticated, currentPlan } = useStripe();
  const { user, credits } = useAuth();

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  const handleTestPayment = async (plan: 'pro' | 'business', billing: 'monthly' | 'annual') => {
    console.log('🧪 Test Stripe Payment:', { plan, billing, user: user?.email });
    await createCheckoutSession(plan, billing);
  };

  return (
    <Card className="mt-8 border-dashed border-2 border-orange-300 bg-orange-50">
      <CardHeader>
        <CardTitle className="text-orange-800">🧪 Debug Stripe Integration</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Authenticated:</strong> {isAuthenticated ? '✅' : '❌'}
          </div>
          <div>
            <strong>Current Plan:</strong> {currentPlan || 'none'}
          </div>
          <div>
            <strong>Credits:</strong> {credits || 'N/A'}
          </div>
          <div>
            <strong>User Email:</strong> {user?.email || 'N/A'}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleTestPayment('pro', 'monthly')}
            disabled={loading}
          >
            Test Pro Monthly
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleTestPayment('pro', 'annual')}
            disabled={loading}
          >
            Test Pro Annual
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleTestPayment('business', 'monthly')}
            disabled={loading}
          >
            Test Business Monthly
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleTestPayment('business', 'annual')}
            disabled={loading}
          >
            Test Business Annual
          </Button>
        </div>

        {loading && (
          <div className="text-orange-600 text-sm">
            ⏳ Création de la session de paiement...
          </div>
        )}
      </CardContent>
    </Card>
  );
}; 