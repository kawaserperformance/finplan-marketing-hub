
import { useState, useEffect } from 'react';
import { useBusinesses } from './useBusinesses';
import { toast } from 'sonner';

export interface UseBusinessSelectorProps {
  onBusinessChange?: (businessId: string) => void;
  initialBusinessId?: string;
}

export interface UseBusinessSelectorResult {
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  handleBusinessChange: (businessId: string) => void;
  setSelectedBusiness: (businessId: string) => void; // Added this line
  loading: boolean;
  error: string | null;
}

export const useBusinessSelector = ({ 
  onBusinessChange,
  initialBusinessId
}: UseBusinessSelectorProps = {}): UseBusinessSelectorResult => {
  const { 
    businesses, 
    loading, 
    selectedBusinessId: contextSelectedBusinessId, 
    setSelectedBusinessId 
  } = useBusinesses();
  const [error, setError] = useState<string | null>(null);
  
  // Use initialBusinessId if provided
  useEffect(() => {
    if (initialBusinessId && initialBusinessId !== contextSelectedBusinessId) {
      setSelectedBusinessId(initialBusinessId);
    }
  }, [initialBusinessId, contextSelectedBusinessId, setSelectedBusinessId]);
  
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
  }, [businesses, contextSelectedBusinessId, error]);

  return {
    businesses,
    selectedBusinessId: contextSelectedBusinessId,
    handleBusinessChange,
    setSelectedBusiness: handleBusinessChange, // Added alias for backward compatibility
    loading,
    error
  };
};
