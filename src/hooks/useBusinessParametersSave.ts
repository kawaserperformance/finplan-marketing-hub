
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { BusinessParametersFormData, BusinessParameters, ValidationErrors } from './useBusinessParametersForm';

export const useBusinessParametersSave = () => {
  const [saving, setSaving] = useState<boolean>(false);
  
  const validateFormData = (
    formData: BusinessParametersFormData,
    errors: ValidationErrors,
    validateAll: () => boolean
  ): boolean => {
    // التحقق من صحة البيانات
    if (!validateAll()) {
      // عرض رسائل الخطأ المناسبة
      const errorMessages = Object.values(errors).filter(Boolean);
      if (errorMessages.length > 0) {
        toast.error(errorMessages[0]);
      }
      return false;
    }
    
    return true;
  };

  const saveParameters = async (
    selectedBusinessId: string,
    formData: BusinessParametersFormData,
    businessParams: BusinessParameters | null,
    errors: ValidationErrors,
    validateAll: () => boolean
  ): Promise<boolean> => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return false;
    }

    if (!validateFormData(formData, errors, validateAll)) {
      return false;
    }

    setSaving(true);
    try {
      // التحقق من مجموع نسب القمع التسويقي
      const funnelTotal = formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage;
      if (Math.abs(funnelTotal - 100) > 0.01) {
        toast.error('مجموع نسب القمع التسويقي يجب أن يكون 100%');
        return false;
      }
      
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

        toast.success('تم حفظ معلمات النشاط التجاري بنجاح');
      }
      return true;
    } catch (error: any) {
      toast.error(`خطأ في حفظ معلمات النشاط التجاري: ${error.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  return {
    saving,
    saveParameters
  };
};
