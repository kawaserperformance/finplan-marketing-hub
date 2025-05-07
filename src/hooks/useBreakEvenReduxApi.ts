
import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  fetchBreakEvenData, 
  saveBreakEvenData as saveBreakEvenDataAction,
  clearBreakEvenErrors
} from '@/store/slices/breakEvenSlice';
import { toast } from 'sonner';
import { BreakEvenData, defaultBreakEvenData } from '@/types/breakEven';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

export const useBreakEvenReduxApi = (businessId: string) => {
  const dispatch = useAppDispatch();
  const { format: formatCurrency } = useCurrencyFormat();
  
  // مسار الوصول المصحح لبيانات نقطة التعادل من متجر Redux مع التعامل مع حالة undefined
  const breakEvenState = useAppSelector(state => state.breakEven);
  
  // استخراج القيم بطريقة آمنة مع قيم افتراضية
  const breakEvenData = breakEvenState?.breakEvenData || null;
  const status = breakEvenState?.status || 'idle';
  const error = breakEvenState?.error || null;

  // جلب بيانات نقطة التعادل عند تغير معرف النشاط التجاري
  useEffect(() => {
    if (businessId) {
      dispatch(fetchBreakEvenData(businessId));
    }
    
    // تنظيف الأخطاء عند الخروج من الصفحة
    return () => {
      dispatch(clearBreakEvenErrors());
    };
  }, [dispatch, businessId]);

  // حفظ بيانات نقطة التعادل
  const handleSaveBreakEvenData = async (data: Partial<BreakEvenData>): Promise<boolean> => {
    try {
      if (!businessId) {
        toast.error('الرجاء اختيار نشاط تجاري أولاً');
        return false;
      }
      
      // Map camelCase to snake_case if needed
      const mappedData: Partial<BreakEvenData> = {
        ...(data.fixedCosts !== undefined ? { fixed_costs: data.fixedCosts } : {}),
        ...(data.unitPrice !== undefined ? { unit_price: data.unitPrice } : {}),
        ...(data.unitVariableCost !== undefined ? { unit_variable_cost: data.unitVariableCost } : {}),
        ...(data.monthlySales !== undefined ? { monthly_sales: data.monthlySales } : {}),
        ...(data.fixed_costs !== undefined ? { fixed_costs: data.fixed_costs } : {}),
        ...(data.unit_price !== undefined ? { unit_price: data.unit_price } : {}),
        ...(data.unit_variable_cost !== undefined ? { unit_variable_cost: data.unit_variable_cost } : {}),
        ...(data.monthly_sales !== undefined ? { monthly_sales: data.monthly_sales } : {})
      };
      
      const resultAction = await dispatch(saveBreakEvenDataAction({
        businessId,
        breakEvenData: {
          ...(breakEvenData?.id ? { id: breakEvenData.id } : {}),
          business_id: businessId, // Ensure business_id is always included
          ...mappedData
        }
      }));
      
      if (saveBreakEvenDataAction.fulfilled.match(resultAction)) {
        toast.success('تم حفظ بيانات نقطة التعادل بنجاح');
        return true;
      } else {
        toast.error('فشل في حفظ بيانات نقطة التعادل');
        return false;
      }
    } catch (error) {
      console.error('Error saving break-even data:', error);
      toast.error('حدث خطأ أثناء حفظ بيانات نقطة التعادل');
      return false;
    }
  };

  // تنسيق القيم المالية باستخدام العملة المحددة
  const formatBreakEvenValue = (value: number): string => {
    // Handle undefined, null or NaN values
    if (value === undefined || value === null || isNaN(value)) {
      return formatCurrency(0);
    }
    return formatCurrency(value);
  };

  // Create a data object with both snake_case and camelCase properties
  const processedData = breakEvenData ? {
    ...breakEvenData,
    business_id: businessId, // Ensure business_id is present
    fixedCosts: breakEvenData.fixed_costs,
    unitPrice: breakEvenData.unit_price,
    unitVariableCost: breakEvenData.unit_variable_cost,
    monthlySales: breakEvenData.monthly_sales
  } : {
    ...defaultBreakEvenData,
    business_id: businessId  // Ensure business_id is present
  };

  return {
    breakEvenData: processedData,
    loading: status === 'loading',
    saving: status === 'loading',
    error,
    handleSave: handleSaveBreakEvenData,
    formatBreakEvenValue
  };
};
