
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { BusinessParametersFormData, BusinessParameters } from './useBusinessParametersForm';
import { validateBusinessParameters } from '@/utils/parameterValidation';

export const useBusinessParametersSave = () => {
  const [saving, setSaving] = useState<boolean>(false);
  
  /**
   * Saves business parameters to the database
   * @param selectedBusinessId Business ID to save parameters for
   * @param formData Form data to save
   * @param businessParams Existing business parameters (if any)
   * @param validateAll Function to validate all form fields
   * @returns Promise resolving to true if save was successful, false otherwise
   */
  const saveParameters = async (
    selectedBusinessId: string,
    formData: BusinessParametersFormData,
    businessParams: BusinessParameters | null,
    validateAll: () => boolean
  ): Promise<boolean> => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return false;
    }

    // Validate data before saving
    if (!validateAll()) {
      return false;
    }

    // Validate funnel percentages
    if (!validateBusinessParameters.validateFunnelTotal(formData)) {
      toast.error('مجموع نسب القمع التسويقي يجب أن يكون 100%');
      return false;
    }

    setSaving(true);
    try {
      if (businessParams) {
        // Update existing parameters
        const { error } = await updateExistingParameters(businessParams.id, formData);
        if (error) throw error;
        toast.success('تم تحديث معلمات النشاط التجاري بنجاح');
      } else {
        // Create new parameters
        const { error } = await createNewParameters(selectedBusinessId, formData);
        if (error) throw error;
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

  /**
   * Updates existing business parameters in the database
   * @param parametersId ID of the parameters to update
   * @param formData Form data to save
   * @returns Supabase query result
   */
  const updateExistingParameters = async (parametersId: string, formData: BusinessParametersFormData) => {
    return await supabase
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
      .eq('id', parametersId);
  };

  /**
   * Creates new business parameters in the database
   * @param businessId Business ID to create parameters for
   * @param formData Form data to save
   * @returns Supabase query result
   */
  const createNewParameters = async (businessId: string, formData: BusinessParametersFormData) => {
    return await supabase
      .from('business_parameters')
      .insert({
        business_id: businessId,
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
  };

  return {
    saving,
    saveParameters
  };
};
