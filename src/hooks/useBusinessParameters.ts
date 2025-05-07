import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Define interface for business parameters
interface BusinessParameters {
  id?: string;
  business_id: string;
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  unit_price: number;
  created_at?: string;
  updated_at?: string;
}

export const useBusinessParameters = (businessId?: string) => {
  const [businessParams, setBusinessParams] = useState<BusinessParameters | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchBusinessParams = async () => {
      try {
        if (!businessId) {
          setLoading(false);
          return;
        }

        // Fetch parameters from database
        const { data, error } = await supabase
          .from('business_parameters')
          .select('*')
          .eq('business_id', businessId)
          .single();

        if (error && error.code !== 'PGRST116') { // Code for "no rows returned"
          throw error;
        }

        // If we found parameters, set them
        if (data) {
          setBusinessParams(data);
        } else {
          // Otherwise set default values
          setBusinessParams({
            business_id: businessId,
            monthly_units: 100,
            unit_direct_cost: 50,
            monthly_fixed_cost: 5000,
            unit_price: 100
          });
        }
      } catch (error: any) {
        console.error('Error fetching business parameters:', error);
        toast.error(`خطأ في جلب معلمات النشاط التجاري: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessParams();
  }, [businessId]);

  return {
    businessParams,
    loading
  };
};

export default useBusinessParameters;
