import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle, XCircle, AlertCircle, RotateCcw, Loader2 } from "lucide-react";
import { AnalysisDetails } from "@/lib/api";

interface ProgressAnalysisProps {
  data?: AnalysisDetails | null;
  progress: number;
  message: string;
  isPolling: boolean;
  isTimeout: boolean;
  error?: Error | null;
  onRetry?: () => void;
}

export const ProgressAnalysis: React.FC<ProgressAnalysisProps> = ({
  data,
  progress,
  message,
  isPolling,
  isTimeout,
  error,
  onRetry,
}) => {
  // Déterminer l'état de l'analyse
  const getAnalysisState = () => {
    if (isTimeout) {
      return {
        icon: AlertCircle,
        title: "Analysis Timeout",
        variant: "destructive" as const,
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200"
      };
    }
    
    if (error) {
      return {
        icon: XCircle,
        title: "Analysis Error",
        variant: "destructive" as const,
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      };
    }
    
    if (data?.status === 'completed') {
      return {
        icon: CheckCircle,
        title: "Analysis Completed",
        variant: "default" as const,
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      };
    }
    
    if (data?.status === 'failed') {
      return {
        icon: XCircle,
        title: "Analysis Failed",
        variant: "destructive" as const,
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      };
    }
    
    return {
      icon: isPolling ? Loader2 : Clock,
      title: "Analysis in Progress",
      variant: "default" as const,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    };
  };

  const state = getAnalysisState();
  const IconComponent = state.icon;

  return (
    <Card className={`${state.bgColor} ${state.borderColor} border-2 transition-all duration-300`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className={`flex items-center ${state.color}`}>
            <IconComponent 
              className={`mr-2 h-5 w-5 ${isPolling && !error && !isTimeout ? 'animate-spin' : ''}`}
            />
            {state.title}
          </CardTitle>
          <div className="flex items-center space-x-2">
            {/* Pourcentage */}
            {(isPolling || data?.status === 'completed') && (
              <div className={`font-bold text-lg ${state.color}`}>
                {progress}%
              </div>
            )}
          </div>
        </div>
        
        <CardDescription className="mt-2">
          {/* Message principal */}
          <div className="text-sm font-medium text-foreground mb-1">
            {message}
          </div>
          
          {/* Informations supplémentaires */}
          {data?.brand && data?.category && (
            <div className="text-xs text-muted-foreground">
              <span className="font-medium">{data.brand}</span>
              <span className="mx-1">•</span>
              <span>{data.category}</span>
            </div>
          )}
          
          {error && (
            <div className="text-xs text-red-600 mt-1">
              {error.message}
            </div>
          )}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {/* Barre de progression */}
        {(isPolling || data?.status === 'completed' || error || isTimeout) && (
          <div className="mb-4">
            <Progress 
              value={error || isTimeout ? 0 : progress} 
              className="w-full h-3 bg-gray-200"
            />
            
            {/* Étapes de progression */}
            {isPolling && !error && !isTimeout && (
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span className={progress >= 10 ? state.color : ''}>Extraction</span>
                <span className={progress >= 30 ? state.color : ''}>Analysis</span>
                <span className={progress >= 70 ? state.color : ''}>LLMs</span>
                <span className={progress >= 90 ? state.color : ''}>Finalization</span>
              </div>
            )}
          </div>
        )}
        
        {/* Actions */}
        <div className="flex items-center justify-end">
          {/* Bouton retry */}
          {(error || isTimeout) && onRetry && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={onRetry}
              className="text-xs"
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Retry
            </Button>
          )}
        </div>
        
        {/* Affichage des résultats partiels */}
        {data?.brand && data?.category && data.status === 'analyzing' && (
          <div className="mt-4 p-3 bg-white/50 rounded-lg border border-white/20">
            <div className="text-sm font-medium text-foreground mb-1">
              Detected information:
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-xs">
                Brand: {data.brand}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Category: {data.category}
              </Badge>
            </div>
          </div>
        )}
        
        {/* Score final */}
        {data?.status === 'completed' && data.analysis && (
          <div className="mt-4 p-3 bg-white/50 rounded-lg border border-white/20">
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {data.analysis.score}/100
                </div>
                <div className="text-xs text-muted-foreground">Visibility Score</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">
                  {data.analysis.totalLLMs}
                </div>
                <div className="text-xs text-muted-foreground">LLMs Analyzed</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}; 