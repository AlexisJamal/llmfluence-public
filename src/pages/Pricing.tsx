import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, Check, Loader2 } from "lucide-react";
import { useStripe } from "@/hooks/use-stripe";
import { useAuth } from "@/hooks/use-auth";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const { 
    loading, 
    createCheckoutSession, 
    isCurrentPlan, 
    getPlanButtonText: getStripePlanButtonText, 
    isPlanDisabled: isStripePlanDisabled,
    isAuthenticated,
    currentPlan 
  } = useStripe();
  const { credits } = useAuth();

  const plans = [
    {
      name: "Free",
      price: "0",
      description: "Perfect for getting started",
      credits: "3 credits/month",
      features: [
        "Basic analysis",
        "Limited reports",
        "Email support"
      ],
      type: 'free' as const
    },
    {
      name: "Pro", 
      monthlyPrice: "19",
      annualPrice: "114", // 50% de réduction
      description: "Best for growing businesses",
      credits: "30 credits/month",
      features: [
        "Full analysis",
        "Detailed reports",
        "Priority support"
      ],
      popular: true,
      type: 'pro' as const
    },
    {
      name: "Business",
      monthlyPrice: "49",
      annualPrice: "294", // 50% de réduction
      description: "For enterprise teams",
      credits: "Unlimited credits",
      features: [
        "Full analysis",
        "Detailed reports",
        "24/7 support",
      ],
      type: 'business' as const
    }
  ];

  const handlePlanUpgrade = (planType: 'pro' | 'business') => {
    createCheckoutSession(planType, billingCycle);
  };

  const isCurrentPlanType = (planType: 'free' | 'pro' | 'business') => {
    if (planType === 'free') return currentPlan === 'free';
    return isCurrentPlan(planType);
  };

  const getPlanButtonText = (planType: 'free' | 'pro' | 'business') => {
    if (planType === 'free') return 'Current Plan';
    if (isCurrentPlan(planType)) return 'Current Plan';
    return currentPlan === 'free' ? 'Upgrade' : 'Change Plan';
  };

  const isPlanDisabled = (planType: 'free' | 'pro' | 'business') => {
    if (planType === 'free') return true;
    return isStripePlanDisabled(planType);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Get more insights with our flexible pricing plans. Upgrade or downgrade at any time.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <div className="relative">
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative h-6 w-12 rounded-full bg-muted transition-colors"
              >
                <div className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-primary transition-transform ${billingCycle === 'annual' ? 'translate-x-6' : ''}`} />
              </button>
            </div>
            <span className={`text-sm ${billingCycle === 'annual' ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
              Annual
              <span className="ml-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                -50%
              </span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`relative transition-all duration-300 hover:shadow-lg ${
                plan.popular ? 'border-primary shadow-md scale-105' : ''
              } ${isCurrentPlanType(plan.type) ? 'ring-2 ring-primary/50' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Crown className="h-3 w-3" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  {plan.type === 'free' ? (
                    <span className="text-4xl font-bold">$0</span>
                  ) : (
                    <span className="text-4xl font-bold">
                      ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                    </span>
                  )}
                  <span className="text-muted-foreground">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                <p className="text-sm text-primary font-medium mt-2">
                  {plan.credits}
                </p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full mt-6 ${
                    plan.popular && !isCurrentPlanType(plan.type)
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'variant-outline'
                  }`}
                  variant={plan.popular && !isCurrentPlanType(plan.type) ? 'default' : 'outline'}
                  disabled={plan.type === 'free' || isPlanDisabled(plan.type)}
                  onClick={() => {
                    if (plan.type !== 'free') {
                      handlePlanUpgrade(plan.type);
                    }
                  }}
                >
                  {loading && isPlanDisabled(plan.type) ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    getPlanButtonText(plan.type)
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Need a custom solution? <a href="mailto:contact@llmfluence.com" className="text-primary hover:underline">Contact us</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;