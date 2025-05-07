
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { BreakEvenData, defaultBreakEvenData, BreakEvenAnalysis } from '@/types/breakEven';
import { toast } from 'sonner';

interface UseBreakEvenAnalysisProps {
  selectedBusinessId: string;
}

export const useBreakEvenAnalysis = ({ selectedBusinessId }: UseBreakEvenAnalysisProps) => {
  const [breakEvenData, setBreakEvenData] = useState<BreakEvenData>({
    ...defaultBreakEvenData,
    business_id: selectedBusinessId || ''
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchBreakEvenData = async () => {
      if (!selectedBusinessId) return;

      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('break_even_analysis')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          // Add camelCase properties for component compatibility
          setBreakEvenData({
            ...data,
            fixedCosts: data.fixed_costs,
            unitPrice: data.unit_price,
            unitVariableCost: data.unit_variable_cost,
            monthlySales: data.monthly_sales
          });
        } else {
          setBreakEvenData({
            ...defaultBreakEvenData,
            business_id: selectedBusinessId
          });
        }
      } catch (error: any) {
        console.error('Error fetching break-even data:', error);
        toast.error(`خطأ في جلب بيانات نقطة التعادل: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBreakEvenData();
  }, [selectedBusinessId]);

  // Update business_id when selectedBusinessId changes
  useEffect(() => {
    if (selectedBusinessId) {
      setBreakEvenData(prevData => ({
        ...prevData,
        business_id: selectedBusinessId
      }));
    }
  }, [selectedBusinessId]);

  const saveBreakEvenData = async (data: Partial<BreakEvenData>): Promise<boolean> => {
    if (!selectedBusinessId) {
      toast.error('يرجى اختيار نشاط تجاري أولاً');
      return false;
    }

    setSaving(true);
    try {
      // Map camelCase to snake_case if needed
      const mappedData: Partial<BreakEvenData> = {
        business_id: selectedBusinessId,
        ...(data.fixedCosts !== undefined ? { fixed_costs: data.fixedCosts } : {}),
        ...(data.unitPrice !== undefined ? { unit_price: data.unitPrice } : {}),
        ...(data.unitVariableCost !== undefined ? { unit_variable_cost: data.unitVariableCost } : {}),
        ...(data.monthlySales !== undefined ? { monthly_sales: data.monthlySales } : {}),
        ...(data.fixed_costs !== undefined ? { fixed_costs: data.fixed_costs } : {}),
        ...(data.unit_price !== undefined ? { unit_price: data.unit_price } : {}),
        ...(data.unit_variable_cost !== undefined ? { unit_variable_cost: data.unit_variable_cost } : {}),
        ...(data.monthly_sales !== undefined ? { monthly_sales: data.monthly_sales } : {})
      };

      const { data: existingData, error: checkError } = await supabase
        .from('break_even_analysis')
        .select('id')
        .eq('business_id', selectedBusinessId)
        .maybeSingle();

      if (checkError) throw checkError;

      let result;
      if (existingData?.id) {
        const { data: updatedData, error } = await supabase
          .from('break_even_analysis')
          .update(mappedData)
          .eq('id', existingData.id)
          .select()
          .single();

        if (error) throw error;
        result = updatedData;
      } else {
        const { data: newData, error } = await supabase
          .from('break_even_analysis')
          .insert({
            business_id: selectedBusinessId,
            fixed_costs: mappedData.fixed_costs || defaultBreakEvenData.fixed_costs,
            unit_price: mappedData.unit_price || defaultBreakEvenData.unit_price,
            unit_variable_cost: mappedData.unit_variable_cost || defaultBreakEvenData.unit_variable_cost,
            monthly_sales: mappedData.monthly_sales || defaultBreakEvenData.monthly_sales
          })
          .select()
          .single();

        if (error) throw error;
        result = newData;
      }

      // Add camelCase properties for component compatibility
      setBreakEvenData({
        ...result,
        fixedCosts: result.fixed_costs,
        unitPrice: result.unit_price,
        unitVariableCost: result.unit_variable_cost,
        monthlySales: result.monthly_sales
      });

      toast.success('تم حفظ بيانات نقطة التعادل بنجاح');
      return true;
    } catch (error: any) {
      console.error('Error saving break-even data:', error);
      toast.error(`خطأ في حفظ بيانات نقطة التعادل: ${error.message}`);
      return false;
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
