
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { MarketingCost } from "@/components/Marketing/MarketingCostsList";

export interface MarketingStrategyInfo {
  id: string;
  business_id: string;
  channels: string[] | null;
  budget: number | null;
  ad_cost_percentage: number | null;
  created_at: string;
  updated_at: string;
}

export const useMarketingStrategy = (businessId: string) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [marketingInfo, setMarketingInfo] = useState<MarketingStrategyInfo | null>(null);
  const [marketingCosts, setMarketingCosts] = useState<MarketingCost[]>([]);
  
  const [formData, setFormData] = useState({
    budget: 0,
    ad_cost_percentage: 0,
    channels: [] as string[],
    tofu_percentage: 40, // Top of funnel
    mofu_percentage: 30, // Middle of funnel
    bofu_percentage: 30, // Bottom of funnel
  });

  // Fetch marketing strategy data when businessId changes
  useEffect(() => {
    const fetchMarketingInfo = async () => {
      if (!businessId) return;
      
      setLoading(true);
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

        setMarketingInfo(data);
        if (data) {
          setFormData(prev => ({
            ...prev,
            budget: data.budget || 0,
            ad_cost_percentage: data.ad_cost_percentage || 0,
            channels: data.channels || [],
          }));
        } else {
          setFormData(prev => ({
            ...prev,
            budget: 0,
            ad_cost_percentage: 0,
            channels: [],
          }));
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
        
        if (paramsData) {
          setFormData(prev => ({
            ...prev,
            tofu_percentage: paramsData.tofu_percentage || 40,
            mofu_percentage: paramsData.mofu_percentage || 30,
            bofu_percentage: paramsData.bofu_percentage || 30,
          }));
        }
        
        // Get marketing costs
        const { data: costsData, error: costsError } = await supabase
          .from('marketing_costs')
          .select('*')
          .eq('business_id', businessId);
          
        if (costsError) {
          throw costsError;
        }
        
        setMarketingCosts(costsData || []);
        
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات استراتيجية التسويق: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketingInfo();
  }, [businessId]);

  const handleSaveStrategy = async () => {
    if (!businessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // Save marketing strategy
      if (marketingInfo) {
        // Update existing data
        const { error } = await supabase
          .from('marketing_strategy')
          .update({
            channels: formData.channels,
            budget: formData.budget,
            ad_cost_percentage: formData.ad_cost_percentage,
          })
          .eq('id', marketingInfo.id);

        if (error) {
          throw error;
        }
      } else {
        // Create new data
        const { data, error } = await supabase
          .from('marketing_strategy')
          .insert({
            business_id: businessId,
            channels: formData.channels,
            budget: formData.budget,
            ad_cost_percentage: formData.ad_cost_percentage,
          })
          .select();

        if (error) {
          throw error;
        }

        setMarketingInfo(data[0]);
      }
      
      // Save funnel distribution parameters
      const { error: paramsError } = await supabase
        .from('business_parameters')
        .upsert({
          business_id: businessId,
          tofu_percentage: formData.tofu_percentage,
          mofu_percentage: formData.mofu_percentage,
          bofu_percentage: formData.bofu_percentage,
        }, {
          onConflict: 'business_id'
        });
      
      if (paramsError) {
        throw paramsError;
      }

      toast.success('تم حفظ استراتيجية التسويق بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في حفظ استراتيجية التسويق: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddCost = async (costData: Omit<MarketingCost, 'id' | 'business_id'>) => {
    if (!businessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('marketing_costs')
        .insert({
          business_id: businessId,
          name: costData.name,
          category: costData.category,
          description: costData.description,
          cost: costData.cost,
        })
        .select();

      if (error) {
        throw error;
      }

      toast.success('تمت إضافة تكلفة التسويق بنجاح');
      setMarketingCosts([...marketingCosts, data[0]]);
      return true;
    } catch (error: any) {
      toast.error(`خطأ في إضافة تكلفة التسويق: ${error.message}`);
      return false;
    }
  };

  const handleUpdateCost = async (id: string, costData: Omit<MarketingCost, 'id' | 'business_id'>) => {
    try {
      const { error } = await supabase
        .from('marketing_costs')
        .update({
          name: costData.name,
          category: costData.category,
          description: costData.description,
          cost: costData.cost,
        })
        .eq('id', id);

      if (error) {
        throw error;
      }

      toast.success('تم تحديث تكلفة التسويق بنجاح');
      
      // Update cost in local list
      setMarketingCosts(marketingCosts.map(cost => 
        cost.id === id ? 
        { 
          ...cost, 
          name: costData.name,
          category: costData.category,
          description: costData.description || null,
          cost: costData.cost,
        } : cost
      ));
      
      return true;
    } catch (error: any) {
      toast.error(`خطأ في تحديث تكلفة التسويق: ${error.message}`);
      return false;
    }
  };

  const handleDeleteCost = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه التكلفة؟')) {
      try {
        const { error } = await supabase
          .from('marketing_costs')
          .delete()
          .eq('id', id);

        if (error) {
          throw error;
        }

        toast.success('تم حذف تكلفة التسويق بنجاح');
        setMarketingCosts(marketingCosts.filter(cost => cost.id !== id));
      } catch (error: any) {
        toast.error(`خطأ في حذف تكلفة التسويق: ${error.message}`);
      }
    }
  };
  
  const updateFormData = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleChannelToggle = (channelId: string) => {
    setFormData(prev => {
      const channels = [...prev.channels];
      if (channels.includes(channelId)) {
        return { ...prev, channels: channels.filter(id => id !== channelId) };
      } else {
        return { ...prev, channels: [...channels, channelId] };
      }
    });
  };

  const updateFunnelPercentage = (stage: string, value: number) => {
    // Calculate current total without selected stage
    let currentTotal = 0;
    
    if (stage !== 'tofu') currentTotal += formData.tofu_percentage;
    if (stage !== 'mofu') currentTotal += formData.mofu_percentage;
    if (stage !== 'bofu') currentTotal += formData.bofu_percentage;
    
    // Ensure total doesn't exceed 100%
    const maxAllowed = 100 - currentTotal;
    const newValue = Math.min(value, maxAllowed);
    
    updateFormData(`${stage}_percentage` as keyof typeof formData, newValue);
    
    // Adjust other percentages to maintain total of 100%
    const remainingPercentage = 100 - (newValue + currentTotal);
    if (remainingPercentage > 0) {
      const otherStages = ['tofu', 'mofu', 'bofu'].filter(s => s !== stage);
      const perStageAdjustment = remainingPercentage / otherStages.length;
      
      otherStages.forEach(s => {
        const currentValue = formData[`${s}_percentage` as keyof typeof formData] as number;
        updateFormData(`${s}_percentage` as keyof typeof formData, currentValue + perStageAdjustment);
      });
    }
  };
  
  return {
    loading,
    saving,
    marketingInfo,
    marketingCosts,
    formData,
    handleSaveStrategy,
    handleAddCost,
    handleUpdateCost,
    handleDeleteCost,
    updateFormData,
    handleChannelToggle,
    updateFunnelPercentage,
  };
};
