import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiService, HistoryItem } from '@/lib/api';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Clock, CheckCircle, XCircle, Globe, TrendingUp, Calendar, ExternalLink, ArrowRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { enUS } from 'date-fns/locale';

const History = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth(); // Only for conditional rendering, no redirect logic
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const {
    data: historyData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['history', currentPage],
    queryFn: () => apiService.history(currentPage, limit),
    enabled: isAuthenticated,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return <HistorySkeleton />;
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive flex items-center">
                <XCircle className="mr-2 h-5 w-5" />
                Error
              </CardTitle>
              <CardDescription>
                Unable to load history
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {error instanceof Error ? error.message : 'An unexpected error occurred'}
              </p>
              <Button onClick={() => refetch()} variant="outline" className="w-full sm:w-auto">
                Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const analyses = historyData?.analyses || [];
  const pagination = historyData?.pagination;

  return (
    <div className="p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4 sm:space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold flex items-center">
              <Calendar className="mr-2 sm:mr-3 h-6 w-6 sm:h-8 sm:w-8" />
              Analysis History
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Find all your previous LLMfluence analyses
            </p>
          </div>

          {/* Analysis List */}
          {analyses.length === 0 ? (
            <Card>
              <CardContent className="p-6 sm:p-8 text-center">
                <TrendingUp className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-muted-foreground mb-4" />
                <h3 className="text-base sm:text-lg font-medium mb-2">No analyses found</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4">
                  You haven't performed any analyses yet. Start now!
                </p>
                <Button onClick={() => navigate('/')}>
                  Create my first analysis
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {analyses.map((analysis) => (
                <AnalysisCard key={analysis.session_id} analysis={analysis} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination && (pagination.currentPage > 1 || pagination.hasMore) && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={pagination.currentPage <= 1}
                className="w-full sm:w-auto"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              
              <span className="text-sm text-muted-foreground">
                Page {pagination.currentPage}
              </span>
              
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => prev + 1)}
                disabled={!pagination.hasMore}
                className="w-full sm:w-auto"
              >
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: HistoryItem['status'] }) => {
  const variants = {
    pending: { variant: 'secondary' as const, icon: Clock, text: 'Pending', hoverClass: 'hover:bg-secondary' },
    analyzing: { variant: 'default' as const, icon: Clock, text: 'In Progress', hoverClass: 'hover:bg-primary' },
    completed: { variant: 'default' as const, icon: CheckCircle, text: 'Completed', hoverClass: 'hover:bg-primary' },
    failed: { variant: 'destructive' as const, icon: XCircle, text: 'Failed', hoverClass: 'hover:bg-destructive' },
  };

  const { variant, icon: Icon, text, hoverClass } = variants[status];

  return (
    <Badge variant={variant} className={`flex items-center space-x-1 ${hoverClass}`}>
      <Icon className="h-3 w-3" />
      <span>{text}</span>
    </Badge>
  );
};

const AnalysisCard = ({ analysis }: { analysis: HistoryItem }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/analysis/${analysis.session_id}`);
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { 
        addSuffix: true,
        locale: enUS 
      });
    } catch {
      return 'Unknown date';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group" onClick={handleViewDetails}>
      <CardContent className="p-4 sm:p-6">
        {/* Header avec URL et statut */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-start space-x-2 mb-2 sm:mb-3">
              <Globe className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
              <a 
                href={analysis.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary flex items-start text-sm font-medium group-hover:text-primary flex-1 min-w-0"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="truncate block">{analysis.url}</span>
                <ExternalLink className="ml-1 h-3 w-3 flex-shrink-0 opacity-60 mt-0.5" />
              </a>
            </div>
          </div>
          
          <div className="flex items-center justify-between sm:justify-end space-x-2 sm:space-x-3">
            <StatusBadge status={analysis.status} />
            {analysis.status === 'completed' && (
              <div className="text-center bg-primary/5 rounded-lg px-2 py-1 sm:px-3 sm:py-1">
                <div className="text-base sm:text-lg font-bold text-primary">{analysis.overall_score}</div>
                <div className="text-xs text-muted-foreground">Score</div>
              </div>
            )}
          </div>
        </div>

        {/* Informations secondaires */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
            {analysis.brand && (
              <div className="flex items-center space-x-1">
                <span className="font-medium text-foreground bg-secondary/50 px-2 py-1 rounded text-xs">
                  {analysis.brand}
                </span>
              </div>
            )}
            {analysis.category && (
              <div className="flex items-center space-x-1">
                <Badge variant="outline" className="text-xs">
                  {analysis.category}
                </Badge>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-between sm:justify-end space-x-3">
            <div className="text-xs text-muted-foreground flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              {formatDate(analysis.created_at)}
            </div>
            <Button variant="outline" size="sm" className="h-8 px-3 text-xs">
              View Details
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const HistorySkeleton = () => (
  <div className="p-4 sm:p-6">
    <div className="max-w-6xl mx-auto">
      <div className="space-y-4 sm:space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 sm:h-10 w-48 sm:w-64" />
          <Skeleton className="h-4 sm:h-5 w-80 sm:w-96" />
        </div>
        <div className="space-y-3 sm:space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-8 w-12" />
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-3">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default History; 