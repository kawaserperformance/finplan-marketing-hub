
import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  fetchMarketingStrategy, 
  saveMarketingStrategy, 
  addMarketingCost, 
  updateMarketingCost, 
  deleteMarketingCost 
} from '@/store/slices/marketingSlice';
import { MarketingStrategyInfo, MarketingCost } from '@/types/marketing';
import { MarketingFormData } from '@/types/marketing';

export const useMarketingRedux = (businessId: string) => {
  const dispatch = useAppDispatch();
  
  const { 
    marketingStrategy, 
    marketingCosts, 
    status, 
    error 
  } = useAppSelector(state => state.marketing);
  
  // جلب بيانات استراتيجية التسويق عند تحميل الصفحة
  useEffect(() => {
    if (businessId) {
      dispatch(fetchMarketingStrategy(businessId));
    }
  }, [dispatch, businessId]);

  // إعداد بيانات النموذج من الاستراتيجية المخزنة
  const formData: MarketingFormData = {
    channels: marketingStrategy?.channels || [],
    budget: marketingStrategy?.budget || 0,
    ad_cost_percentage: marketingStrategy?.ad_cost_percentage || 0,
    // استخدام القيم من استراتيجية التسويق إذا كانت موجودة وإلا استخدام القيم الافتراضية
    tofu_percentage: marketingStrategy?.tofu_percentage || 30,
    mofu_percentage: marketingStrategy?.mofu_percentage || 40,
    bofu_percentage: marketingStrategy?.bofu_percentage || 30,
  };

  // تعامل مع حفظ الاستراتيجية
  const handleSaveStrategy = async (): Promise<boolean> => {
    try {
      const strategyData = {
        channels: formData.channels,
        budget: formData.budget,
        ad_cost_percentage: formData.ad_cost_percentage,
        tofu_percentage: formData.tofu_percentage,
        mofu_percentage: formData.mofu_percentage,
        bofu_percentage: formData.bofu_percentage,
      };
      
      const resultAction = await dispatch(saveMarketingStrategy({
        businessId,
        strategyId: marketingStrategy?.id,
        strategyData
      }));
      
      return !saveMarketingStrategy.rejected.match(resultAction);
    } catch (error) {
      console.error('Error saving marketing strategy:', error);
      return false;
    }
  };
  
  // تعامل مع إضافة تكلفة تسويق جديدة
  const handleAddCost = async (
    costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>
  ): Promise<boolean> => {
    try {
      const resultAction = await dispatch(addMarketingCost({ businessId, costData }));
      return !addMarketingCost.rejected.match(resultAction);
    } catch (error) {
      console.error('Error adding marketing cost:', error);
      return false;
    }
  };
  
  // تعامل مع تحديث تكلفة تسويق
  const handleUpdateCost = async (
    id: string,
    costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>
  ): Promise<boolean> => {
    try {
      const resultAction = await dispatch(updateMarketingCost({ id, costData }));
      return !updateMarketingCost.rejected.match(resultAction);
    } catch (error) {
      console.error('Error updating marketing cost:', error);
      return false;
    }
  };
  
  // تعامل مع حذف تكلفة تسويق
  const handleDeleteCost = async (id: string): Promise<void> => {
    try {
      await dispatch(deleteMarketingCost(id));
    } catch (error) {
      console.error('Error deleting marketing cost:', error);
    }
  };
  
  return {
    formData,
    marketingCosts,
    loading: status === 'loading',
    error,
    handleSaveStrategy,
    handleAddCost,
    handleUpdateCost,
    handleDeleteCost,
  };
};
