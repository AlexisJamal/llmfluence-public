import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { useProgressiveAnalysis } from '@/hooks/use-progressive-analysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ProgressAnalysis } from '@/components/ui/progress-analysis';
import { ArrowLeft, CheckCircle, XCircle, Globe, Users, Award, ExternalLink, Lock, Crown } from 'lucide-react';
import { AnalysisDetails, InsufficientCreditsError } from '@/lib/api';

const Analysis = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, refreshCredits } = useAuth(); // Only for conditional rendering, no redirect logic
  const { toast } = useToast();

  // Utilisation du nouveau hook de polling progressif
  const {
    data: analysis,
    isLoading,
    error,
    progress,
    estimatedMessage,
    isPolling,
    isTimeout,
    retry,
  } = useProgressiveAnalysis({
    sessionId: id,
    enabled: !!id && isAuthenticated,
    onComplete: async (data) => {
      toast({
        title: "Analysis completed!",
        description: `The analysis of ${data.url} has been completed successfully.`,
      });
      
      // Refresh credits after successful analysis (credits are deducted after completion)
      await refreshCredits();
    },
    onError: async (error) => {
      // Handle insufficient credits error specifically
      if ((error as InsufficientCreditsError).code === 402) {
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
          title: "Analysis error",
          description: error.message,
          variant: "destructive",
        });
      }
    },
  });

  if (isLoading) {
    return <AnalysisSkeleton />;
  }

  if (error && !analysis) {
    return (
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive flex items-center">
                <XCircle className="mr-2 h-5 w-5" />
                Error
              </CardTitle>
              <CardDescription>
                Unable to load analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {error.message || 'An unexpected error occurred'}
              </p>
              <Button onClick={() => retry()} variant="outline">
                Retry
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Analysis Not Found</CardTitle>
              <CardDescription>
                This analysis does not exist or you don't have permission to view it.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">LLMfluence Analysis</h1>
              <StatusBadge status={analysis.status} />
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Globe className="h-4 w-4" />
              <a 
                href={analysis.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary flex items-center"
              >
                {analysis.url}
                <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Nouveau composant de progression */}
          <ProgressAnalysis
            data={analysis}
            progress={progress}
            message={estimatedMessage}
            isPolling={isPolling}
            isTimeout={isTimeout}
            error={error}
            onRetry={retry}
          />

          {/* Results */}
          {analysis.status === 'completed' && analysis.analysis && (
            <ResultsSection analysis={analysis} />
          )}
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: AnalysisDetails['status'] }) => {
  const variants = {
    pending: { variant: 'secondary' as const, icon: CheckCircle, text: 'Pending' },
    analyzing: { variant: 'default' as const, icon: CheckCircle, text: 'Analyzing' },
    completed: { variant: 'default' as const, icon: CheckCircle, text: 'Completed' },
    failed: { variant: 'destructive' as const, icon: XCircle, text: 'Failed' },
  };

  const { variant, icon: Icon, text } = variants[status];

  return (
    <Badge variant={variant} className="flex items-center space-x-1 px-3 py-1">
      <Icon className="h-3 w-3" />
      <span>{text}</span>
    </Badge>
  );
};



const CompetitorsSection = ({ competitors }: { competitors: Record<string, number> }) => {
  const [showAll, setShowAll] = useState(false);
  
  // Convert to array and sort by mention count (value is already the count)
  const competitorEntries = Object.entries(competitors)
    .sort(([, a], [, b]) => b - a); // Sort by occurrence count descending
  
  const displayedCompetitors = showAll ? competitorEntries : competitorEntries.slice(0, 5);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="mr-2 h-5 w-5" />
          Top Identified Competitors
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {displayedCompetitors.map(([name, count]) => (
            <div key={name} className="border-l-4 border-primary pl-4">
              <div className="font-medium">{name}</div>
            </div>
          ))}
        </div>
        
        {competitorEntries.length > 5 && (
          <div className="mt-4 text-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Less' : `Show All ${competitorEntries.length} Competitors`}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const ResultsSection = ({ analysis }: { analysis: AnalysisDetails }) => {
  const navigate = useNavigate();
  
  if (!analysis.analysis) return null;

  const { analysis: results } = analysis;
  const llmEntries = Object.entries(results.llmResults);
  const isFree = results.is_free === true;

  const getStatusText = (type: string, value: boolean) => {
    switch (type) {
      case 'known':
        return value ? 'Known by the model' : 'Unknown by the model';
      case 'top10':
        return value ? 'In top references of the model' : 'Not in top references';
      case 'coherent':
        return value ? 'Model giving coherent infos about the brand' : 'Model lacks brand info';
      default:
        return '';
    }
  };

  const getStatusColor = (type: string, value: boolean) => {
    if (type === 'coherent') {
      return value ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800';
    }
    return value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const renderLLMCard = (key: string, result: {
    displayName: string;
    provider: string;
    score: number;
    is_known: boolean;
    is_top10: boolean;
    is_coherent: boolean;
  }, index: number) => (
    <div key={key} className="border rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="font-medium">{result.displayName}</div>
          <div className="text-sm text-muted-foreground">{result.provider}</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{result.score}/100</div>
          <div className="text-xs text-muted-foreground">Score</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        <span className={`px-2 py-1 rounded ${getStatusColor('known', result.is_known)}`}>
          {getStatusText('known', result.is_known)}
        </span>
        <span className={`px-2 py-1 rounded ${getStatusColor('top10', result.is_top10)}`}>
          {getStatusText('top10', result.is_top10)}
        </span>
        <span className={`px-2 py-1 rounded ${getStatusColor('coherent', result.is_coherent)}`}>
          {getStatusText('coherent', result.is_coherent)}
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* LLM Results */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Award className="mr-2 h-5 w-5" />
              Results by LLM
            </div>
            {isFree && llmEntries.length > 1 && (
              <Badge variant="outline" className="text-xs">
                Free Plan - Limited Results
              </Badge>
            )}
          </CardTitle>
          {isFree && llmEntries.length > 1 && (
            <CardDescription>
              Showing results from 1 out of {llmEntries.length} LLMs. Upgrade to see complete analysis across all models.
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Premier LLM - toujours visible */}
            {llmEntries.slice(0, 1).map(([key, result], index) => (
              <div key={key}>
                {renderLLMCard(key, result, index)}
              </div>
            ))}
            
            {/* LLMs supplémentaires avec overlay */}
            {llmEntries.slice(1).length > 0 && (
              <div className="relative">
                {llmEntries.slice(1).map(([key, result], index) => (
                  <div key={key} className={isFree ? "opacity-30" : ""}>
                    {renderLLMCard(key, result, index + 1)}
                  </div>
                ))}
                
                {/* Overlay uniquement sur les LLMs supplémentaires */}
                {isFree && llmEntries.length > 1 && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
                    <Lock className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm font-medium text-muted-foreground mb-3 text-center">
                      Upgrade to see complete analysis
                    </p>
                    <Button 
                      size="sm" 
                      onClick={() => navigate('/pricing')}
                      className="flex items-center gap-1"
                    >
                      <Crown className="h-3 w-3" />
                      Upgrade Plan
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Banner for Free Users */}
      {isFree && llmEntries.length > 1 && (
        <Card className="border-primary bg-gradient-to-r from-primary/5 to-primary/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Crown className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="font-semibold text-lg">Get Complete Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Unlock results from all {llmEntries.length} LLMs and get the most comprehensive brand visibility analysis.
                  </p>
                </div>
              </div>
              <Button onClick={() => navigate('/pricing')} size="lg">
                View Pricing
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Competitors */}
      {Object.keys(results.competitors).length > 0 && (
        <CompetitorsSection competitors={results.competitors} />
      )}
    </div>
  );
};

const AnalysisSkeleton = () => (
  <div className="p-6">
    <div className="max-w-4xl mx-auto">
      <div className="space-y-6">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-60 w-full" />
      </div>
    </div>
  </div>
);

export default Analysis; 