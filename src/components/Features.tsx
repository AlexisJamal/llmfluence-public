import { Brain, Target, TrendingUp, Shield, Zap, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "AI Model Analysis",
    description: "Deep analysis of how your brand is represented across multiple large language models including GPT, Claude, and others."
  },
  {
    icon: Target,
    title: "Brand Positioning",
    description: "Understand your brand's position in the AI knowledge landscape and identify opportunities for improvement."
  },
  {
    icon: TrendingUp,
    title: "Influence Tracking",
    description: "Monitor your brand's influence and reach within AI training data and model responses over time."
  },
  {
    icon: Shield,
    title: "Reputation Monitoring",
    description: "Track how AI models perceive your brand sentiment and identify potential reputation risks early."
  },
  {
    icon: Zap,
    title: "Rapid Insights",
    description: "Get quick results with our advanced analysis engine that processes your website efficiently."
  },
  {
    icon: BarChart3,
    title: "Detailed Reports",
    description: "Comprehensive reports with actionable recommendations to improve your brand's AI presence."
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Brand Analysis
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Unlock the power of AI-driven brand intelligence with our advanced analysis tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-elegant transition-all duration-300 hover:scale-105 group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};