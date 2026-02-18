import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Zap, BarChart3 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { apiService, InsufficientCreditsError } from "@/lib/api";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();
  const { isAuthenticated, refreshCredits } = useAuth();
  const navigate = useNavigate();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      toast({
        title: "URL Required",
        description: "Please enter a website URL to analyze",
        variant: "destructive",
      });
      return;
    }

    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to perform an analysis",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    setIsAnalyzing(true);
    
    try {
      const response = await apiService.analysis.start(url);
      
      // Redirect to analysis page
      navigate(`/analysis/${response.sessionId}`);
    } catch (error) {
      console.error('Analysis start error:', error);
      
      // Handle insufficient credits error specifically
      if (error instanceof Error && (error as InsufficientCreditsError).code === 402) {
        const creditsError = error as InsufficientCreditsError;
        toast({
          title: "Insufficient Credits",
          description: `You need at least ${creditsError.requiredCredits || 1} credit to perform an analysis. Please recharge your account to continue.`,
          variant: "destructive",
        });
        
        // Refresh credits to show current balance
        await refreshCredits();
      } else {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Unable to start analysis",
          variant: "destructive",
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-accent-gradient opacity-30" />
      
      {/* Hero image */}
      <div className="absolute right-0 top-0 h-full w-1/2 opacity-20">
        <img 
          src={heroImage} 
          alt="AI Analysis Visualization" 
          className="h-full w-full object-cover"
        />
      </div>



      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Logo/Brand */}
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <BarChart3 className="h-12 w-12 text-primary" />
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-hero-gradient bg-clip-text text-transparent">
                  llmfluence
                </h1>
              </div>
            </div>

            {/* Tagline */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight">
              Measure Your Brand's Presence in{" "}
              <span className="bg-hero-gradient bg-clip-text text-transparent">
                LLMs
              </span>
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover how AI models understand and represent your brand. Get insights into your digital footprint 
              across the AI landscape with comprehensive analysis and actionable recommendations.
            </p>

            <form onSubmit={handleAnalyze} className="max-w-2xl mx-auto mb-16">
              <div className="flex flex-col sm:flex-row gap-4 p-2 bg-card/50 backdrop-blur-sm rounded-lg border border-border/50 shadow-elegant">
                <Input
                  type="url"
                  name="url"
                  id="website-url"
                  autoComplete="url"
                  placeholder="Enter your website URL (e.g., https://example.com)"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1 border-0 bg-transparent text-lg placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                  disabled={isAnalyzing}
                />
                <Button 
                  type="submit" 
                  variant="hero" 
                  size="lg"
                  disabled={isAnalyzing}
                  className="sm:w-auto w-full"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Analyze Brand
                    </>
                  )}
                </Button>
              </div>
            </form>

            {/* Trust indicators */}
            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-primary" />
                <span>Fast Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span>Detailed Reports</span>
              </div>
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-primary" />
                <span>AI-Powered Insights</span>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
};