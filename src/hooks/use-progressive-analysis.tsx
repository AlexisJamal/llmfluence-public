import { useState, useEffect, useRef } from 'react';
import { apiService, AnalysisDetails } from '@/lib/api';

interface ProgressiveAnalysisState {
  data: AnalysisDetails | null;
  isLoading: boolean;
  error: Error | null;
  progress: number;
  estimatedMessage: string;
  isPolling: boolean;
  isTimeout: boolean;
}

interface UseProgressiveAnalysisOptions {
  sessionId?: string;
  enabled?: boolean;
  pollInterval?: number;
  timeoutMinutes?: number;
  onComplete?: (data: AnalysisDetails) => void;
  onError?: (error: Error) => void;
  onUpdate?: (data: AnalysisDetails) => void;
}

const PROGRESS_STAGES = [
  { threshold: 0, message: "Initializing analysis...", progress: 10 },
  { threshold: 10, message: "Extracting page content...", progress: 30 },
  { threshold: 30, message: "LLMs analysis in progress...", progress: 70 },
  { threshold: 70, message: "Finalizing analysis...", progress: 90 },
  { threshold: 90, message: "Analysis completed", progress: 100 },
];

export const useProgressiveAnalysis = (options: UseProgressiveAnalysisOptions) => {
  const {
    sessionId,
    enabled = true,
    pollInterval = 2000,
    timeoutMinutes = 5,
    onComplete,
    onError,
    onUpdate,
  } = options;

  const [state, setState] = useState<ProgressiveAnalysisState>({
    data: null,
    isLoading: false,
    error: null,
    progress: 0,
    estimatedMessage: "Waiting...",
    isPolling: false,
    isTimeout: false,
  });

  const intervalRef = useRef<NodeJS.Timeout>();
  const timeoutRef = useRef<NodeJS.Timeout>();
  const startTimeRef = useRef<number>();
  const isActiveRef = useRef<boolean>(false);
  const previousStatusRef = useRef<string | null>(null);

  const calculateEstimatedProgress = (data: AnalysisDetails, elapsedTime: number): { progress: number; message: string } => {
    // Si l'API retourne déjà un progress, l'utiliser
    if (data.progress !== undefined) {
      const stage = PROGRESS_STAGES.find(s => data.progress! >= s.threshold) || PROGRESS_STAGES[0];
      return {
        progress: data.progress,
        message: data.message || stage.message
      };
    }

    // Estimation basée sur le statut et le temps écoulé
    let estimatedProgress = 10;
    let message = "Initializing analysis...";

    switch (data.status) {
      case 'pending':
        estimatedProgress = Math.min(10 + (elapsedTime / 30000) * 20, 30); // 10-30% sur 30s
        message = "Extracting page content...";
        break;
      case 'analyzing':
        // Si brand/category sont disponibles, on est plus avancé
        if (data.brand || data.category) {
          estimatedProgress = Math.min(50 + (elapsedTime / 120000) * 40, 90); // 50-90% sur 2min
          message = "LLMs analysis in progress...";
        } else {
          estimatedProgress = Math.min(30 + (elapsedTime / 60000) * 20, 50); // 30-50% sur 1min
          message = "LLMs analysis in progress...";
        }
        break;
      case 'completed':
        estimatedProgress = 100;
        message = "Analysis completed with success!";
        break;
      case 'failed':
        estimatedProgress = 0;
        message = "Analysis failed";
        break;
    }

    return {
      progress: Math.round(estimatedProgress),
      message: data.message || message
    };
  };

  const cleanup = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = undefined;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = undefined;
    }
    isActiveRef.current = false;
  };

  const fetchAnalysis = async () => {
    if (!sessionId || !isActiveRef.current) return;

    try {
      const data = await apiService.analysis.getById(sessionId);
      
      // Debug temporaire pour vérifier les données récupérées
      console.log('🔍 Debug Analysis Data:', {
        sessionId,
        status: data.status,
        hasAnalysis: !!data.analysis,
        isFree: data.analysis?.is_free,
        fullAnalysisData: data.analysis
      });
      
      if (!isActiveRef.current) return; // Guard contre les appels après cleanup
      
      const elapsedTime = Date.now() - (startTimeRef.current || Date.now());
      const { progress, message } = calculateEstimatedProgress(data, elapsedTime);

      setState(prev => ({
        ...prev,
        data,
        error: null,
        progress,
        estimatedMessage: message,
        isLoading: false,
      }));

      onUpdate?.(data);

      // Vérifier si c'est un changement d'état (pour éviter les notifications répétées)
      const isStatusChange = previousStatusRef.current !== null && previousStatusRef.current !== data.status;
      const isFirstLoad = previousStatusRef.current === null;
      
      // Mettre à jour le statut précédent
      previousStatusRef.current = data.status;

      // Arrêter le polling si terminé ou échoué
      if (data.status === 'completed' || data.status === 'failed') {
        cleanup();
        setState(prev => ({ ...prev, isPolling: false }));

        // Ne déclencher les callbacks que lors d'un changement d'état, pas au premier chargement
        if (isStatusChange && !isFirstLoad) {
          if (data.status === 'completed') {
            onComplete?.(data);
          } else if (data.status === 'failed') {
            onError?.(new Error(data.error || 'Analysis failed'));
          }
        }
      }
    } catch (error) {
      if (!isActiveRef.current) return; // Guard contre les appels après cleanup
      
      const errorObj = error instanceof Error ? error : new Error('Unknown error');
      cleanup();
      setState(prev => ({
        ...prev,
        error: errorObj,
        isLoading: false,
        isPolling: false,
      }));
      
      onError?.(errorObj);
    }
  };

  const startPolling = () => {
    if (!sessionId || !enabled || isActiveRef.current) return;

    isActiveRef.current = true;
    startTimeRef.current = Date.now();
    previousStatusRef.current = null; // Reset status tracking for new analysis

    setState(prev => ({
      ...prev,
      isLoading: true,
      isPolling: true,
      error: null,
      isTimeout: false,
    }));

    // Configuration du timeout
    timeoutRef.current = setTimeout(() => {
      if (!isActiveRef.current) return;
      
      cleanup();
      const timeoutError = new Error(`Timeout: Analysis took more than ${timeoutMinutes} minutes`);
      setState(prev => ({
        ...prev,
        isTimeout: true,
        isPolling: false,
        error: timeoutError,
      }));
      onError?.(timeoutError);
    }, timeoutMinutes * 60 * 1000);

    // Premier appel immédiat
    fetchAnalysis();

    // Configuration du polling
    intervalRef.current = setInterval(fetchAnalysis, pollInterval);
  };

  const stopPolling = () => {
    cleanup();
    setState(prev => ({ ...prev, isPolling: false }));
  };

  const retry = () => {
    cleanup();
    setState(prev => ({
      ...prev,
      error: null,
      isTimeout: false,
    }));
    setTimeout(startPolling, 100);
  };

  // Démarrage/arrêt du polling basé sur sessionId et enabled
  useEffect(() => {
    if (sessionId && enabled) {
      startPolling();
    } else {
      stopPolling();
    }

    return cleanup;
  }, [sessionId, enabled]); // Seulement ces deux dépendances

  // Cleanup au démontage
  useEffect(() => {
    return cleanup;
  }, []);

  return {
    ...state,
    startPolling,
    stopPolling,
    retry,
  };
}; 