import { useEffect, useState } from "react";
import { ASYNC_KYES } from "../storage/asyncKeys";
import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCOUNT_PROGRESS_KEY = ASYNC_KYES.ACCOUNT_PROGRESS;

type UseAccountProgressReturnType = {
  step: number | null;
  loading: boolean;
  error: string | null;
  updateStep: (newStep: number) => Promise<void>;
  clearStep: () => Promise<void>;
}

const useAccountProgress = (): UseAccountProgressReturnType => {
  const [step, setStep] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    
    const fetchProgress = async () => {
      try {
        const savedStep = await AsyncStorage.getItem(ACCOUNT_PROGRESS_KEY);
        
        if (!mounted) return;
        
        if (savedStep !== null) {
          const parsed = Number(savedStep);
          if (!Number.isNaN(parsed)) {
            console.log('[useAccountProgress] Loaded step:', parsed);
            setStep(parsed);
          }
        } else {
          console.log('[useAccountProgress] No saved step found');
        }
      } catch (err: any) {
        console.error('[useAccountProgress] Error loading step:', err);
        if (mounted) setError(err?.message ?? 'Failed to load step');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchProgress();

    return () => {
      mounted = false;
    };
  }, []);

  const updateStep = async (newStep: number) => {
    try {
      await AsyncStorage.setItem(ACCOUNT_PROGRESS_KEY, newStep.toString());
      setStep(newStep);
      console.log('[useAccountProgress] Step updated to:', newStep);
    } catch (err: any) {
      console.error('[useAccountProgress] Error updating step:', err);
      setError(err?.message ?? 'Failed to update step');
      throw err;
    }
  };

  const clearStep = async () => {
    try {
      await AsyncStorage.removeItem(ACCOUNT_PROGRESS_KEY);
      setStep(null);
      console.log('[useAccountProgress] Step cleared');
    } catch (err: any) {
      console.error('[useAccountProgress] Error clearing step:', err);
      setError(err?.message ?? 'Failed to clear step');
      throw err;
    }
  };

  return { step, loading, error, updateStep, clearStep };
}

export default useAccountProgress;