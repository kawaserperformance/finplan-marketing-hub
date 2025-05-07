
import { supabase } from '@/integrations/supabase/client';
import { MarketingStrategyInfo } from '@/types/marketing';
import { toast } from "sonner";

/**
 * Fetches marketing strategy info for a business
 */
export const fetchMarketingInfo = async (businessId: string): Promise<{
  marketingInfo: MarketingStrategyInfo | null,
  marketingCosts: any[]
}> => {
  try {
    // Get marketing strategy
    const { data, error } = await supabase
      .from('marketing_strategy')
      .select('*')
      .eq('business_id', businessId)
      .maybeSingle();

    if (error) {
      throw error;
    }

    // Get marketing costs
    const { data: costsData, error: costsError } = await supabase
      .from('marketing_costs')
      .select('*')
      .eq('business_id', businessId);
      
    if (costsError) {
      throw costsError;
    }
    
    return {
      marketingInfo: data,
      marketingCosts: costsData || []
    };
  } catch (error: any) {
    toast.error(`خطأ في جلب بيانات استراتيجية التسويق: ${error.message}`);
    throw error;
  }
};

/**
 * Saves marketing strategy for a business
 */
export const saveMarketingStrategy = async (
  businessId: string, 
  strategyId: string | undefined, 
  strategyData: {
    channels: string[],
    budget: number,
    ad_cost_percentage: number,
    tofu_percentage?: number,
    mofu_percentage?: number,
    bofu_percentage?: number,
  }
): Promise<MarketingStrategyInfo | null> => {
  try {
    let result = null;
    
    // Save marketing strategy
    if (strategyId) {
      // Update existing data
      const { error } = await supabase
        .from('marketing_strategy')
        .update(strategyData)
        .eq('id', strategyId);

      if (error) {
        throw error;
      }
      
      result = { 
        id: strategyId, 
        business_id: businessId, 
        ...strategyData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      } as MarketingStrategyInfo;
    } else {
      // Create new data
      const { data, error } = await supabase
        .from('marketing_strategy')
        .insert({
          business_id: businessId,
          ...strategyData
        })
        .select();

      if (error) {
        throw error;
      }

      result = data?.[0] || null;
    }

    return result;
  } catch (error: any) {
    toast.error(`خطأ في حفظ استراتيجية التسويق: ${error.message}`);
    throw error;
  }
};
