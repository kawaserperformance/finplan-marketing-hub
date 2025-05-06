
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";

interface BusinessParameters {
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

interface BusinessParametersFormData {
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

interface UseBusinessParametersResult {
  loading: boolean;
  saving: boolean;
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  businessParams: BusinessParameters | null;
  formData: BusinessParametersFormData;
  setSelectedBusinessId: (id: string) => void;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  handleSave: () => Promise<void>;
}

export const useBusinessParameters = (userId: string | undefined): UseBusinessParametersResult => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [businessParams, setBusinessParams] = useState<BusinessParameters | null>(null);
  
  const defaultFormData = {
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
  
  const [formData, setFormData] = useState<BusinessParametersFormData>(defaultFormData);

  // جلب قائمة الأعمال التجارية
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!userId) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', userId);

        if (error) {
          throw error;
        }

        setBusinesses(data || []);
        if (data && data.length > 0) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [userId]);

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

  const handleSave = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    // التحقق من أن مجموع نسب القمع التسويقي يساوي 100%
    const funnelTotal = formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage;
    if (funnelTotal !== 100) {
      toast.error(`مجموع نسب القمع التسويقي يجب أن يكون 100%، القيمة الحالية: ${funnelTotal}%`);
      return;
    }

    setSaving(true);
    try {
      if (businessParams) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('business_parameters')
          .update({
            monthly_units: formData.monthly_units,
            unit_direct_cost: formData.unit_direct_cost,
            monthly_fixed_cost: formData.monthly_fixed_cost,
            profit_margin_percentage: formData.profit_margin_percentage,
            variable_cost_percentage: formData.variable_cost_percentage,
            initial_investment: formData.initial_investment,
            tofu_percentage: formData.tofu_percentage,
            mofu_percentage: formData.mofu_percentage,
            bofu_percentage: formData.bofu_percentage,
          })
          .eq('id', businessParams.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث معلمات النشاط التجاري بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('business_parameters')
          .insert({
            business_id: selectedBusinessId,
            monthly_units: formData.monthly_units,
            unit_direct_cost: formData.unit_direct_cost,
            monthly_fixed_cost: formData.monthly_fixed_cost,
            profit_margin_percentage: formData.profit_margin_percentage,
            variable_cost_percentage: formData.variable_cost_percentage,
            initial_investment: formData.initial_investment,
            tofu_percentage: formData.tofu_percentage,
            mofu_percentage: formData.mofu_percentage,
            bofu_percentage: formData.bofu_percentage,
          })
          .select();

        if (error) {
          throw error;
        }

        setBusinessParams(data[0]);
        toast.success('تم حفظ معلمات النشاط التجاري بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ معلمات النشاط التجاري: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return {
    loading,
    saving,
    businesses,
    selectedBusinessId,
    businessParams,
    formData,
    setSelectedBusinessId,
    setFormData,
    handleSave
  };
};
