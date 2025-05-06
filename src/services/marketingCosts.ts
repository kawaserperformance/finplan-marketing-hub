
import { supabase } from '@/integrations/supabase/client';
import { MarketingCost, MarketingCostCategory } from "@/types/marketing";
import { toast } from "sonner";

/**
 * Adds a new marketing cost
 */
export const addMarketingCost = async (
  businessId: string,
  costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>
): Promise<MarketingCost> => {
  try {
    const { data, error } = await supabase
      .from('marketing_costs')
      .insert({
        business_id: businessId,
        ...costData
      })
      .select();

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      throw new Error('لم يتم إضافة تكلفة التسويق');
    }
    
    // التحقق من صحة نوع البيانات
    const result = data[0] as unknown as MarketingCost;
    if (typeof result.category === 'string') {
      // تحويل النوع إلى MarketingCostCategory إذا كان نصًا
      result.category = result.category as MarketingCostCategory;
    }
    
    return result;
  } catch (error: any) {
    toast.error(`خطأ في إضافة تكلفة التسويق: ${error.message}`);
    throw error;
  }
};

/**
 * Updates an existing marketing cost
 */
export const updateMarketingCost = async (
  id: string,
  costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>
): Promise<void> => {
  try {
    const { error } = await supabase
      .from('marketing_costs')
      .update(costData)
      .eq('id', id);

    if (error) {
      throw error;
    }
  } catch (error: any) {
    toast.error(`خطأ في تحديث تكلفة التسويق: ${error.message}`);
    throw error;
  }
};

/**
 * Deletes a marketing cost
 */
export const deleteMarketingCost = async (id: string): Promise<void> => {
  try {
    const { error } = await supabase
      .from('marketing_costs')
      .delete()
      .eq('id', id);

    if (error) {
      throw error;
    }
  } catch (error: any) {
    toast.error(`خطأ في حذف تكلفة التسويق: ${error.message}`);
    throw error;
  }
};
