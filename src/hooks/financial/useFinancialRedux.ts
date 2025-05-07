
import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  fetchFinancialInfo, 
  fetchProducts, 
  saveFinancialInfo,
  updateCostBreakdown,
  clearFinanceErrors
} from '@/store/slices/financeSlice';
import { toast } from 'sonner';
import { FinancialPlanInfo, CostBreakdown } from '@/components/Financial/types';

export const useFinancialRedux = (businessId: string) => {
  const dispatch = useAppDispatch();
  
  const { 
    financialInfo, 
    products, 
    costBreakdown,
    status, 
    error 
  } = useAppSelector(state => state.finance);

  // جلب البيانات المالية عند تغير معرف النشاط التجاري
  useEffect(() => {
    if (businessId) {
      dispatch(fetchFinancialInfo(businessId));
      dispatch(fetchProducts(businessId));
    }
    
    // تنظيف الأخطاء عند الخروج من الصفحة
    return () => {
      dispatch(clearFinanceErrors());
    };
  }, [dispatch, businessId]);

  // حفظ البيانات المالية
  const handleSaveFinancialData = async (
    financialData: Partial<FinancialPlanInfo>,
    costData: CostBreakdown
  ): Promise<Partial<FinancialPlanInfo> | null> => {
    try {
      if (!businessId) {
        toast.error('الرجاء اختيار نشاط تجاري أولاً');
        return null;
      }
      
      // تحديث مخزن cost breakdown
      dispatch(updateCostBreakdown(costData));
      
      // حفظ البيانات المالية
      const resultAction = await dispatch(saveFinancialInfo({
        businessId,
        financialData: {
          ...(financialInfo?.id ? { id: financialInfo.id } : {}),
          ...financialData
        },
        costData
      }));
      
      if (saveFinancialInfo.fulfilled.match(resultAction)) {
        return resultAction.payload;
      }
      
      return null;
    } catch (error) {
      console.error('Error saving financial data:', error);
      return null;
    }
  };

  return {
    financialInfo,
    products,
    costBreakdown,
    loading: status === 'loading',
    saving: status === 'loading',
    error,
    handleSave: handleSaveFinancialData
  };
};
