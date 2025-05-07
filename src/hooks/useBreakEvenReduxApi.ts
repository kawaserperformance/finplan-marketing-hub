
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
  
  // 从Redux存储中获取断点分析状态
  const breakEvenState = useAppSelector(state => state.breakEven);
  
  // 安全地提取值并提供默认值
  const breakEvenData = breakEvenState?.breakEvenData || null;
  const status = breakEvenState?.status || 'idle';
  const error = breakEvenState?.error || null;

  // 当业务ID变化时获取断点数据
  useEffect(() => {
    if (businessId) {
      console.log('Dispatching fetchBreakEvenData for business:', businessId);
      dispatch(fetchBreakEvenData(businessId));
    }
    
    // 离开页面时清除错误
    return () => {
      dispatch(clearBreakEvenErrors());
    };
  }, [dispatch, businessId]);

  // 保存断点数据
  const handleSaveBreakEvenData = async (data: Partial<BreakEvenData>): Promise<boolean> => {
    try {
      if (!businessId) {
        toast.error('الرجاء اختيار نشاط تجاري أولاً');
        return false;
      }
      
      console.log('Saving break-even data:', data);
      
      // 确保包含business_id
      const dataToSave = {
        ...data,
        business_id: businessId
      };
      
      const resultAction = await dispatch(saveBreakEvenDataAction({
        businessId,
        breakEvenData: dataToSave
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

  // 使用选定的货币格式化财务值
  const formatBreakEvenValue = (value: number): string => {
    // Handle undefined, null or NaN values
    if (value === undefined || value === null || isNaN(value)) {
      return formatCurrency(0);
    }
    return formatCurrency(value);
  };

  // 创建包含snake_case和camelCase属性的数据对象
  const processedData = breakEvenData ? {
    ...breakEvenData,
    business_id: businessId, // 确保business_id存在
    fixedCosts: breakEvenData.fixed_costs,
    unitPrice: breakEvenData.unit_price,
    unitVariableCost: breakEvenData.unit_variable_cost,
    monthlySales: breakEvenData.monthly_sales
  } : {
    ...defaultBreakEvenData,
    business_id: businessId  // 确保business_id存在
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
