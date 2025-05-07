
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { BreakEvenAnalysis, BreakEvenData, defaultBreakEvenData } from '@/types/breakEven';

interface UseBreakEvenAnalysisProps {
  selectedBusinessId: string;
}

export const useBreakEvenAnalysis = ({ selectedBusinessId }: UseBreakEvenAnalysisProps) => {
  const [breakEvenData, setBreakEvenData] = useState<BreakEvenData>(defaultBreakEvenData);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  // جلب بيانات نقطة التعادل عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchBreakEvenData = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        // Use explicit type casting to work with the table
        const { data, error } = await supabase
          .from('break_even_analysis')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle() as { data: BreakEvenAnalysis | null, error: any };

        if (error) {
          throw error;
        }

        if (data) {
          setBreakEvenData({
            fixedCosts: data.fixed_costs || defaultBreakEvenData.fixedCosts,
            unitPrice: data.unit_price || defaultBreakEvenData.unitPrice,
            unitVariableCost: data.unit_variable_cost || defaultBreakEvenData.unitVariableCost,
            monthlySales: data.monthly_sales || defaultBreakEvenData.monthlySales
          });
        } else {
          setBreakEvenData(defaultBreakEvenData);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات نقطة التعادل: ${error.message}`);
        setBreakEvenData(defaultBreakEvenData);
      } finally {
        setLoading(false);
      }
    };

    fetchBreakEvenData();
  }, [selectedBusinessId]);

  const saveBreakEvenData = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // التحقق مما إذا كانت البيانات موجودة بالفعل
      const { data: existingData, error: fetchError } = await supabase
        .from('break_even_analysis')
        .select('id')
        .eq('business_id', selectedBusinessId)
        .maybeSingle() as { data: BreakEvenAnalysis | null, error: any };

      if (fetchError) {
        throw fetchError;
      }

      if (existingData) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('break_even_analysis')
          .update({
            fixed_costs: breakEvenData.fixedCosts,
            unit_price: breakEvenData.unitPrice,
            unit_variable_cost: breakEvenData.unitVariableCost,
            monthly_sales: breakEvenData.monthlySales,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingData.id) as { error: any };

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات نقطة التعادل بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { error } = await supabase
          .from('break_even_analysis')
          .insert({
            business_id: selectedBusinessId,
            fixed_costs: breakEvenData.fixedCosts,
            unit_price: breakEvenData.unitPrice,
            unit_variable_cost: breakEvenData.unitVariableCost,
            monthly_sales: breakEvenData.monthlySales
          }) as { error: any };

        if (error) {
          throw error;
        }

        toast.success('تم حفظ بيانات نقطة التعادل بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات نقطة التعادل: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return {
    breakEvenData,
    setBreakEvenData,
    loading,
    saving,
    saveBreakEvenData
  };
};
