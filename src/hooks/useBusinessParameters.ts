import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Расширенный интерфейс для бизнес-параметров
export interface BusinessParameters {
  id?: string;
  business_id: string;
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  unit_price: number;
  // Расширенные параметры для анализа
  profit_margin_percentage: number;
  variable_cost_percentage: number;
  initial_investment: number;
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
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
          // Ensure all required fields are present
          const processedData = {
            ...data,
            // Добавляем недостающие поля, если они отсутствуют
            profit_margin_percentage: data.profit_margin_percentage ?? 20,
            variable_cost_percentage: data.variable_cost_percentage ?? 60,
            initial_investment: data.initial_investment ?? 50000,
            tofu_percentage: data.tofu_percentage ?? 40,
            mofu_percentage: data.mofu_percentage ?? 40,
            bofu_percentage: data.bofu_percentage ?? 20,
            unit_price: data.unit_price ?? 100
          };
          setBusinessParams(processedData as BusinessParameters);
        } else {
          // Otherwise set default values
          setBusinessParams({
            business_id: businessId,
            monthly_units: 100,
            unit_direct_cost: 50,
            monthly_fixed_cost: 5000,
            unit_price: 100,
            // Добавляем необходимые значения по умолчанию
            profit_margin_percentage: 20,
            variable_cost_percentage: 60,
            initial_investment: 50000,
            tofu_percentage: 40,
            mofu_percentage: 40,
            bofu_percentage: 20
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
