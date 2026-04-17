import { useState, useCallback, createContext, useContext, ReactNode, useEffect } from 'react';
import { mockAICreditsStats, AICreditsStats, AIUsageRecord, mockAIUsageRecords } from '@/data/mockAICredits';

interface CreditsContextType {
  credits: AICreditsStats;
  usageRecords: AIUsageRecord[];
  remaining: number;
  isLow: boolean;
  isEmpty: boolean;
  hasEnoughCredits: (cost: number) => boolean;
  consumeCredits: (cost: number, documentInfo: Omit<AIUsageRecord, 'id' | 'creditsUsed'>) => void;
  addCredits: (amount: number) => void;
  refetchCredits: () => Promise<void>;
}

const CreditsContext = createContext<CreditsContextType | undefined>(undefined);

export const CreditsProvider = ({ children }: { children: ReactNode }) => {
  const [credits, setCredits] = useState<AICreditsStats | null>(null);
  const [usageRecords, setUsageRecords] = useState<AIUsageRecord[]>([]);

  const fetchCreditPlans = useCallback(async () => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const token = localStorage.getItem('access_token');

      // Don't fetch if the user is not logged in
      if (!token) return;

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      };

      const walletRes = await fetch(`${baseUrl}/letters/billing/wallet/`, {
        method: 'GET',
        headers,
      });
      const walletData = await walletRes.json();
      setCredits(walletData);

      const transactionsRes = await fetch(`${baseUrl}/letters/billing/transactions/`, {
        method: 'GET',
        headers,
      });
      const transactionsData = await transactionsRes.json();
      setUsageRecords(transactionsData);

    } catch (err) {
      console.error('Error fetching credit plans:', err);
    }
  }, []);

  useEffect(() => {
    fetchCreditPlans();
  }, [fetchCreditPlans]);

  const refetchCredits = useCallback(async () => {
    await fetchCreditPlans();
  }, [fetchCreditPlans]);

  const remaining = credits
    ? (credits.total_credits || 0) - (credits.used_credits || 0)
    : 0;

  const isLow = remaining > 0 && remaining <= 5;
  const isEmpty = remaining <= 0;

  const hasEnoughCredits = useCallback((cost: number) => {
    return remaining >= cost;
  }, [remaining]);

  const consumeCredits = useCallback(
    (cost: number, documentInfo: Omit<AIUsageRecord, 'id' | 'creditsUsed'>) => {
      setCredits(prev => {
        if (!prev) return prev;

        return {
          ...prev,
          used_credits: (prev.used_credits || 0) + cost,
        };
      });

      const newRecord: AIUsageRecord = {
        id: `${Date.now()}`,
        ...documentInfo,
        creditsUsed: cost,
      };

      setUsageRecords(prev => [newRecord, ...prev]);
    },
    []
  );

  const addCredits = useCallback((amount: number) => {
    setCredits(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        total_credits: (prev.total_credits || 0) + amount,
      };
    });
  }, []);

  return (
    <CreditsContext.Provider value={{
      credits,
      usageRecords,
      remaining,
      isLow,
      isEmpty,
      hasEnoughCredits,
      consumeCredits,
      addCredits,
      refetchCredits,
    }}>
      {children}
    </CreditsContext.Provider>
  );
};

export const useCredits = (): CreditsContextType => {
  const context = useContext(CreditsContext);
  if (context === undefined) {
    throw new Error('useCredits must be used within a CreditsProvider');
  }
  return context;
};
