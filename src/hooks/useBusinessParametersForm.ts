
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { validateField, validateFunnelTotal, validateAllFields } from '@/utils/parameterValidation';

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

export interface ValidationErrors {
  monthly_units?: string;
  unit_direct_cost?: string;
  monthly_fixed_cost?: string;
  profit_margin_percentage?: string;
  variable_cost_percentage?: string;
  initial_investment?: string;
  tofu_percentage?: string;
  mofu_percentage?: string;
  bofu_percentage?: string;
  funnelTotal?: string;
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
  const [errors, setErrors] = useState<ValidationErrors>({});

  // تحديث البيانات مع التحقق من صحتها
  const updateFormData = (name: keyof BusinessParametersFormData, value: number) => {
    const error = validateField(name, value);
    
    const newFormData = {
      ...formData,
      [name]: value
    };
    
    setFormData(newFormData);
    
    // تحديث الأخطاء للحقل المحدد
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
    
    // التحقق من مجموع نسب القمع التسويقي إذا كان الحقل المُحدَّث متعلق بالقمع التسويقي
    if (name === 'tofu_percentage' || name === 'mofu_percentage' || name === 'bofu_percentage') {
      const funnelError = validateFunnelTotal(newFormData);
      setErrors(prev => ({
        ...prev,
        funnelTotal: funnelError
      }));
    }
  };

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
          const newFormData = {
            monthly_units: data.monthly_units || 0,
            unit_direct_cost: data.unit_direct_cost || 0,
            monthly_fixed_cost: data.monthly_fixed_cost || 0,
            profit_margin_percentage: data.profit_margin_percentage || 0,
            variable_cost_percentage: data.variable_cost_percentage || 0,
            initial_investment: data.initial_investment || 0,
            tofu_percentage: data.tofu_percentage || 40,
            mofu_percentage: data.mofu_percentage || 30,
            bofu_percentage: data.bofu_percentage || 30,
          };
          
          setFormData(newFormData);
          
          // Validate all fields during initial load
          const newErrors = validateAllFields(newFormData);
          setErrors(newErrors);
        } else {
          setFormData(defaultFormData);
          setErrors({});
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب معلمات النشاط التجاري: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessParameters();
  }, [selectedBusinessId]);

  // التحقق من صحة كل البيانات
  const validateAll = (): boolean => {
    const newErrors = validateAllFields(formData);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    businessParams,
    formData,
    setFormData: (newData: BusinessParametersFormData) => setFormData(newData),
    updateFormData,
    loading,
    errors,
    validateAll,
  };
};
