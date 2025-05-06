
import { supabase } from '@/integrations/supabase/client';
import { MarketingStrategyInfo } from '@/types/marketing';
import { toast } from "sonner";

/**
 * Fetches marketing strategy info for a business
 */
export const fetchMarketingInfo = async (businessId: string): Promise<{
  marketingInfo: MarketingStrategyInfo | null,
  funnelParams: {
    tofu_percentage: number,
    mofu_percentage: number,
    bofu_percentage: number
  },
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

    // Get funnel distribution params
    const { data: paramsData, error: paramsError } = await supabase
      .from('business_parameters')
      .select('tofu_percentage, mofu_percentage, bofu_percentage')
      .eq('business_id', businessId)
      .maybeSingle();
    
    if (paramsError) {
      throw paramsError;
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
      funnelParams: {
        tofu_percentage: paramsData?.tofu_percentage || 40,
        mofu_percentage: paramsData?.mofu_percentage || 30,
        bofu_percentage: paramsData?.bofu_percentage || 30,
      },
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
  },
  funnelData: {
    tofu_percentage: number,
    mofu_percentage: number,
    bofu_percentage: number,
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
    
    // Save funnel distribution parameters
    const { error: paramsError } = await supabase
      .from('business_parameters')
      .upsert({
        business_id: businessId,
        ...funnelData
      }, {
        onConflict: 'business_id'
      });
    
    if (paramsError) {
      throw paramsError;
    }

    return result;
  } catch (error: any) {
    toast.error(`خطأ في حفظ استراتيجية التسويق: ${error.message}`);
    throw error;
  }
};
