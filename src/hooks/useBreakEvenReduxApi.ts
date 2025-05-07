
import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  fetchBreakEvenData, 
  saveBreakEvenData,
  clearBreakEvenErrors
} from '@/store/slices/breakEvenSlice';
import { toast } from 'sonner';
import { BreakEvenData } from '@/types/breakEven';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

export const useBreakEvenReduxApi = (businessId: string) => {
  const dispatch = useAppDispatch();
  const { format: formatCurrency } = useCurrencyFormat();
  
  // مسار الوصول المصحح لبيانات نقطة التعادل من متجر Redux
  const { 
    breakEvenData,
    status, 
    error 
  } = useAppSelector(state => (state as any).breakEven);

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
      
      const resultAction = await dispatch(saveBreakEvenData({
        businessId,
        breakEvenData: {
          ...(breakEvenData?.id ? { id: breakEvenData.id } : {}),
          ...data
        }
      }));
      
      if (saveBreakEvenData.fulfilled.match(resultAction)) {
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
    return formatCurrency(value);
  };

  return {
    breakEvenData,
    loading: status === 'loading',
    saving: status === 'loading', // تصحيح: استخدام نوع البيانات المطابق للحالة
    error,
    handleSave: handleSaveBreakEvenData,
    formatBreakEvenValue
  };
};
