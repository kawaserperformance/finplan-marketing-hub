import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { MarketingCost } from "@/components/Marketing/MarketingCostsList";
import { MarketingStrategyInfo, MarketingFormData, UseMarketingStrategyResult } from "@/types/marketing";
import { 
  fetchMarketingInfo, 
  saveMarketingStrategy, 
  addMarketingCost,
  updateMarketingCost, 
  deleteMarketingCost 
} from "@/services/marketingService";
import { updateFormDataField, toggleChannelInArray, updateFunnelStagePercentage } from "@/utils/marketingUtils";

export const useMarketingStrategy = (businessId: string): UseMarketingStrategyResult => {
  // ... keep existing code (state definitions and other variables)
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [marketingInfo, setMarketingInfo] = useState<MarketingStrategyInfo | null>(null);
  const [marketingCosts, setMarketingCosts] = useState<MarketingCost[]>([]);
  
  const [formData, setFormData] = useState<MarketingFormData>({
    budget: 0,
    ad_cost_percentage: 0,
    channels: [],
    tofu_percentage: 40,
    mofu_percentage: 30,
    bofu_percentage: 30,
  });

  // Fetch marketing strategy data when businessId changes
  useEffect(() => {
    const loadMarketingData = async () => {
      if (!businessId) return;
      
      setLoading(true);
      try {
        const { marketingInfo, funnelParams, marketingCosts } = await fetchMarketingInfo(businessId);
        
        setMarketingInfo(marketingInfo);
        setMarketingCosts(marketingCosts);
        
        setFormData({
          budget: marketingInfo?.budget || 0,
          ad_cost_percentage: marketingInfo?.ad_cost_percentage || 0,
          channels: marketingInfo?.channels || [],
          tofu_percentage: funnelParams.tofu_percentage,
          mofu_percentage: funnelParams.mofu_percentage,
          bofu_percentage: funnelParams.bofu_percentage,
        });
      } catch (error) {
        // Error is already handled in the service
      } finally {
        setLoading(false);
      }
    };

    loadMarketingData();
  }, [businessId]);

  const handleSaveStrategy = async (): Promise<boolean> => {
    if (!businessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return false;
    }

    setSaving(true);
    try {
      const result = await saveMarketingStrategy(
        businessId,
        marketingInfo?.id,
        {
          channels: formData.channels,
          budget: formData.budget,
          ad_cost_percentage: formData.ad_cost_percentage,
        },
        {
          tofu_percentage: formData.tofu_percentage,
          mofu_percentage: formData.mofu_percentage,
          bofu_percentage: formData.bofu_percentage,
        }
      );
      
      if (result) {
        setMarketingInfo(result);
      }
      
      return true;
    } catch (error) {
      // Error is already handled in the service
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleAddCost = async (costData: Omit<MarketingCost, 'id' | 'business_id'>): Promise<boolean> => {
    if (!businessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return false;
    }

    try {
      const newCost = await addMarketingCost(businessId, costData);
      setMarketingCosts([...marketingCosts, newCost]);
      toast.success('تمت إضافة تكلفة التسويق بنجاح');
      return true;
    } catch (error) {
      // Error is already handled in the service
      return false;
    }
  };

  const handleUpdateCost = async (id: string, costData: Omit<MarketingCost, 'id' | 'business_id'>): Promise<boolean> => {
    try {
      await updateMarketingCost(id, costData);
      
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
      
      toast.success('تم تحديث تكلفة التسويق بنجاح');
      return true;
    } catch (error) {
      // Error is already handled in the service
      return false;
    }
  };

  const handleDeleteCost = async (id: string): Promise<void> => {
    if (confirm('هل أنت متأكد من حذف هذه التكلفة؟')) {
      try {
        await deleteMarketingCost(id);
        setMarketingCosts(marketingCosts.filter(cost => cost.id !== id));
        toast.success('تم حذف تكلفة التسويق بنجاح');
      } catch (error) {
        // Error is already handled in the service
      }
    }
  };
  
  const updateFormData = (field: keyof MarketingFormData, value: any) => {
    setFormData(prev => updateFormDataField(prev, field, value));
  };
  
  const handleChannelToggle = (channelId: string) => {
    setFormData(prev => ({
      ...prev,
      channels: toggleChannelInArray(prev.channels, channelId)
    }));
  };

  const updateFunnelPercentage = (stage: string, value: number) => {
    setFormData(prev => updateFunnelStagePercentage(prev, stage, value));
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

// Export the types for convenience
export type { MarketingStrategyInfo, MarketingFormData, UseMarketingStrategyResult } from "@/types/marketing";
