
import { useState } from 'react';
import { toast } from "sonner";
import { supabase } from '@/integrations/supabase/client';
import { FinancialPlanInfo, Product } from '@/components/Financial/types';

export const useFinancialDataSaver = (
  selectedBusinessId: string,
  financialInfo: FinancialPlanInfo | null,
  setFinancialInfo: (info: FinancialPlanInfo) => void,
  products: Product[]
) => {
  const [saving, setSaving] = useState(false);
  
  const handleSave = async (
    formData: {
      initial_investment: number,
      monthly_operating_costs: number,
      breakeven_point: string,
    },
    totalMonthlyCosts: number
  ) => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // حساب نقطة التعادل بناءً على البيانات المدخلة
      let breakEvenPoint = '';
      
      if (products.length > 0) {
        // حساب متوسط هامش الربح للمنتجات
        const totalRevenue = products.reduce((acc, product) => acc + product.price, 0);
        const totalCost = products.reduce((acc, product) => acc + product.cost, 0);
        if (totalRevenue > 0) {
          const averageMargin = (totalRevenue - totalCost) / totalRevenue;
          if (averageMargin > 0) {
            const unitsNeeded = Math.ceil(totalMonthlyCosts / averageMargin / (totalRevenue / products.length));
            breakEvenPoint = `تحتاج إلى بيع ${unitsNeeded} وحدة شهرياً للوصول إلى نقطة التعادل`;
          }
        }
      }

      if (financialInfo) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('financial_plan')
          .update({
            initial_investment: formData.initial_investment,
            monthly_operating_costs: totalMonthlyCosts,
            breakeven_point: breakEvenPoint || formData.breakeven_point,
          })
          .eq('id', financialInfo.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات الخطة المالية بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('financial_plan')
          .insert({
            business_id: selectedBusinessId,
            initial_investment: formData.initial_investment,
            monthly_operating_costs: totalMonthlyCosts,
            breakeven_point: breakEvenPoint,
          })
          .select();

        if (error) {
          throw error;
        }

        setFinancialInfo(data[0]);
        toast.success('تم حفظ بيانات الخطة المالية بنجاح');
      }
      
      return {
        monthly_operating_costs: totalMonthlyCosts,
        breakeven_point: breakEvenPoint || formData.breakeven_point
      };
      
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات الخطة المالية: ${error.message}`);
      return null;
    } finally {
      setSaving(false);
    }
  };

  return {
    saving,
    handleSave
  };
};
