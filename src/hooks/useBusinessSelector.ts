
import { useState, useEffect } from 'react';
import { useBusinesses } from './useBusinesses';
import { toast } from 'sonner';

export interface UseBusinessSelectorProps {
  onBusinessChange?: (businessId: string) => void;
}

export interface UseBusinessSelectorResult {
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  handleBusinessChange: (businessId: string) => void;
  loading: boolean;
  error: string | null;
}

export const useBusinessSelector = ({ 
  onBusinessChange 
}: UseBusinessSelectorProps = {}): UseBusinessSelectorResult => {
  const { 
    businesses, 
    loading, 
    selectedBusinessId, 
    setSelectedBusinessId 
  } = useBusinesses();
  const [error, setError] = useState<string | null>(null);
  
  // Handle business change
  const handleBusinessChange = (businessId: string) => {
    try {
      setSelectedBusinessId(businessId);
      if (onBusinessChange) {
        onBusinessChange(businessId);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'حدث خطأ أثناء تغيير النشاط التجاري';
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  // Clean up error when businesses or selection changes
  useEffect(() => {
    if (error && businesses.length > 0) {
      setError(null);
    }
  }, [businesses, selectedBusinessId, error]);

  return {
    businesses,
    selectedBusinessId,
    handleBusinessChange,
    loading,
    error
  };
};
