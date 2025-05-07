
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
  
  // Get break-even analysis state from Redux store
  const breakEvenState = useAppSelector(state => state.breakEven);
  
  // Safely extract values with default fallbacks
  const breakEvenData = breakEvenState?.breakEvenData || null;
  const status = breakEvenState?.status || 'idle';
  const error = breakEvenState?.error || null;

  // Fetch break-even data when business ID changes
  useEffect(() => {
    if (businessId) {
      console.log('Dispatching fetchBreakEvenData for business:', businessId);
      dispatch(fetchBreakEvenData(businessId));
    }
    
    // Clear errors when leaving the page
    return () => {
      dispatch(clearBreakEvenErrors());
    };
  }, [dispatch, businessId]);

  // Save break-even data
  const handleSaveBreakEvenData = async (data: Partial<BreakEvenData>): Promise<boolean> => {
    try {
      if (!businessId) {
        toast.error('الرجاء اختيار نشاط تجاري أولاً');
        return false;
      }
      
      console.log('Saving break-even data:', data);
      
      // Ensure business_id is included
      const dataToSave = {
        ...data,
        business_id: businessId
      };
      
      // Make sure both snake_case and camelCase properties exist
      if ('fixedCosts' in dataToSave && !('fixed_costs' in dataToSave)) {
        dataToSave.fixed_costs = dataToSave.fixedCosts;
      }
      
      if ('unitPrice' in dataToSave && !('unit_price' in dataToSave)) {
        dataToSave.unit_price = dataToSave.unitPrice;
      }
      
      if ('unitVariableCost' in dataToSave && !('unit_variable_cost' in dataToSave)) {
        dataToSave.unit_variable_cost = dataToSave.unitVariableCost;
      }
      
      if ('monthlySales' in dataToSave && !('monthly_sales' in dataToSave)) {
        dataToSave.monthly_sales = dataToSave.monthlySales;
      }
      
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

  // Format financial values using selected currency
  const formatBreakEvenValue = (value: number | null | undefined): string => {
    // Handle undefined, null or NaN values
    if (value === undefined || value === null || isNaN(value)) {
      return formatCurrency(0);
    }
    return formatCurrency(value);
  };

  // Prepare default data with business_id
  const defaultData = {
    ...defaultBreakEvenData,
    business_id: businessId
  };

  // Create an object with both snake_case and camelCase properties
  const processedData = breakEvenData ? {
    ...breakEvenData,
    business_id: businessId, // Ensure business_id exists
    // Set camelCase properties with fallbacks
    fixedCosts: breakEvenData.fixed_costs !== undefined ? breakEvenData.fixed_costs : 
               (breakEvenData.fixedCosts !== undefined ? breakEvenData.fixedCosts : defaultData.fixed_costs),
    unitPrice: breakEvenData.unit_price !== undefined ? breakEvenData.unit_price : 
              (breakEvenData.unitPrice !== undefined ? breakEvenData.unitPrice : defaultData.unit_price),
    unitVariableCost: breakEvenData.unit_variable_cost !== undefined ? breakEvenData.unit_variable_cost : 
                     (breakEvenData.unitVariableCost !== undefined ? breakEvenData.unitVariableCost : defaultData.unit_variable_cost),
    monthlySales: breakEvenData.monthly_sales !== undefined ? breakEvenData.monthly_sales : 
                 (breakEvenData.monthlySales !== undefined ? breakEvenData.monthlySales : defaultData.monthly_sales),
    // Ensure snake_case properties also exist with fallbacks
    fixed_costs: breakEvenData.fixed_costs !== undefined ? breakEvenData.fixed_costs : 
                (breakEvenData.fixedCosts !== undefined ? breakEvenData.fixedCosts : defaultData.fixed_costs),
    unit_price: breakEvenData.unit_price !== undefined ? breakEvenData.unit_price : 
               (breakEvenData.unitPrice !== undefined ? breakEvenData.unitPrice : defaultData.unit_price),
    unit_variable_cost: breakEvenData.unit_variable_cost !== undefined ? breakEvenData.unit_variable_cost : 
                       (breakEvenData.unitVariableCost !== undefined ? breakEvenData.unitVariableCost : defaultData.unit_variable_cost),
    monthly_sales: breakEvenData.monthly_sales !== undefined ? breakEvenData.monthly_sales : 
                  (breakEvenData.monthlySales !== undefined ? breakEvenData.monthlySales : defaultData.monthly_sales)
  } : defaultData;

  return {
    breakEvenData: processedData,
    loading: status === 'loading',
    saving: status === 'loading',
    error,
    handleSave: handleSaveBreakEvenData,
    formatBreakEvenValue
  };
};
