
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";

export interface BusinessParameters {
  id: string;
  business_id: string;
  monthly_units: number | null;
  unit_direct_cost: number | null;
  monthly_fixed_cost: number | null;
  profit_margin_percentage: number | null;
  variable_cost_percentage: number | null;
  initial_investment: number | null;
  tofu_percentage: number | null;
  mofu_percentage: number | null;
  bofu_percentage: number | null;
}

export interface BusinessParametersFormData {
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  profit_margin_percentage: number;
  variable_cost_percentage: number;
  initial_investment: number;
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
}

export const defaultFormData = {
  monthly_units: 0,
  unit_direct_cost: 0,
  monthly_fixed_cost: 0,
  profit_margin_percentage: 0,
  variable_cost_percentage: 0,
  initial_investment: 0,
  tofu_percentage: 40,
  mofu_percentage: 30,
  bofu_percentage: 30,
};

export const useBusinessParametersForm = (selectedBusinessId: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [businessParams, setBusinessParams] = useState<BusinessParameters | null>(null);
  const [formData, setFormData] = useState<BusinessParametersFormData>(defaultFormData);

  // جلب معلمات النشاط التجاري عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchBusinessParameters = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('business_parameters')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setBusinessParams(data);
        if (data) {
          setFormData({
            monthly_units: data.monthly_units || 0,
            unit_direct_cost: data.unit_direct_cost || 0,
            monthly_fixed_cost: data.monthly_fixed_cost || 0,
            profit_margin_percentage: data.profit_margin_percentage || 0,
            variable_cost_percentage: data.variable_cost_percentage || 0,
            initial_investment: data.initial_investment || 0,
            tofu_percentage: data.tofu_percentage || 40,
            mofu_percentage: data.mofu_percentage || 30,
            bofu_percentage: data.bofu_percentage || 30,
          });
        } else {
          setFormData(defaultFormData);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب معلمات النشاط التجاري: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessParameters();
  }, [selectedBusinessId]);

  return {
    businessParams,
    formData,
    setFormData,
    loading,
  };
};
