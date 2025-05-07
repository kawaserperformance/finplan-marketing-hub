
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
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

export const useFinancialReduxApi = (businessId: string) => {
  const dispatch = useAppDispatch();
  const { format: formatCurrency } = useCurrencyFormat();
  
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
        toast.success('تم حفظ البيانات المالية بنجاح');
        return resultAction.payload;
      } else {
        toast.error('فشل في حفظ البيانات المالية');
      }
      
      return null;
    } catch (error) {
      console.error('Error saving financial data:', error);
      toast.error('حدث خطأ أثناء حفظ البيانات المالية');
      return null;
    }
  };

  // تنسيق القيم المالية باستخدام العملة المحددة
  const formatFinancialValue = (value: number): string => {
    return formatCurrency(value);
  };

  return {
    financialInfo,
    // تأكد من أن products دائما مصفوفة
    products: Array.isArray(products) ? products : [],
    // تأكد من وجود costBreakdown دائما
    costBreakdown: costBreakdown || {
      rent: 0,
      utilities: 0,
      salaries: 0,
      marketing: 0,
      other: 0,
    },
    loading: status === 'loading',
    saving: status === 'loading',
    error,
    handleSave: handleSaveFinancialData,
    formatFinancialValue
  };
};
