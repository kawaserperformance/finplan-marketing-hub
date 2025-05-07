
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { BreakEvenData, defaultBreakEvenData } from '@/types/breakEven';

// 定义状态类型
interface BreakEvenState {
  breakEvenData: BreakEvenData | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// 初始状态
const initialState: BreakEvenState = {
  breakEvenData: null,
  status: 'idle',
  error: null
};

// Helper function to ensure all properties exist in both formats
const ensureProperties = (data: Partial<BreakEvenData>): BreakEvenData => {
  const result = { ...data } as BreakEvenData;
  
  // Ensure camelCase from snake_case
  result.fixedCosts = data.fixed_costs ?? data.fixedCosts ?? defaultBreakEvenData.fixed_costs;
  result.unitPrice = data.unit_price ?? data.unitPrice ?? defaultBreakEvenData.unit_price;
  result.unitVariableCost = data.unit_variable_cost ?? data.unitVariableCost ?? defaultBreakEvenData.unit_variable_cost;
  result.monthlySales = data.monthly_sales ?? data.monthlySales ?? defaultBreakEvenData.monthly_sales;
  
  // Ensure snake_case from camelCase
  result.fixed_costs = data.fixed_costs ?? data.fixedCosts ?? defaultBreakEvenData.fixed_costs;
  result.unit_price = data.unit_price ?? data.unitPrice ?? defaultBreakEvenData.unit_price;
  result.unit_variable_cost = data.unit_variable_cost ?? data.unitVariableCost ?? defaultBreakEvenData.unit_variable_cost;
  result.monthly_sales = data.monthly_sales ?? data.monthlySales ?? defaultBreakEvenData.monthly_sales;
  
  // Ensure business_id exists
  result.business_id = data.business_id || '';
  
  return result;
};

// 获取数据
export const fetchBreakEvenData = createAsyncThunk(
  'breakEven/fetchData',
  async (businessId: string, { rejectWithValue }) => {
    try {
      console.log('Fetching break-even data for business:', businessId);
      if (!businessId) {
        throw new Error('Business ID is required');
      }
      
      const { data, error } = await supabase
        .from('break_even_analysis')
        .select('*')
        .eq('business_id', businessId)
        .maybeSingle();

      if (error) {
        throw new Error(error.message);
      }
      
      // 如果没有找到数据，返回默认值
      if (!data) {
        const defaultData = ensureProperties({
          ...defaultBreakEvenData,
          business_id: businessId
        });
        console.log('No break-even data found, using default data:', defaultData);
        return defaultData;
      }
      
      // 添加驼峰命名属性以兼容组件
      const processedData = ensureProperties({
        ...data,
        business_id: businessId
      });
      
      console.log('Fetched break-even data:', processedData);
      return processedData;
    } catch (error: any) {
      console.error('Error fetching break-even data:', error);
      return rejectWithValue(error.message);
    }
  }
);

// 保存数据
export const saveBreakEvenData = createAsyncThunk(
  'breakEven/saveData',
  async ({ businessId, breakEvenData }: { businessId: string; breakEvenData: Partial<BreakEvenData> }, { rejectWithValue }) => {
    try {
      console.log('Saving break-even data for business:', businessId, breakEvenData);
      
      // 确保 business_id 存在
      if (!businessId) {
        throw new Error('Business ID is required');
      }
      
      // 映射驼峰属性到下划线属性
      const mappedData = {
        business_id: businessId,
        fixed_costs: breakEvenData.fixedCosts ?? breakEvenData.fixed_costs ?? defaultBreakEvenData.fixed_costs,
        unit_price: breakEvenData.unitPrice ?? breakEvenData.unit_price ?? defaultBreakEvenData.unit_price,
        unit_variable_cost: breakEvenData.unitVariableCost ?? breakEvenData.unit_variable_cost ?? defaultBreakEvenData.unit_variable_cost,
        monthly_sales: breakEvenData.monthlySales ?? breakEvenData.monthly_sales ?? defaultBreakEvenData.monthly_sales
      };
      
      // 检查数据是否已存在
      const { data: existingData, error: checkError } = await supabase
        .from('break_even_analysis')
        .select('id')
        .eq('business_id', businessId)
        .maybeSingle();

      if (checkError) {
        throw new Error(checkError.message);
      }

      let result;

      if (existingData?.id) {
        // 更新现有数据
        console.log('Updating existing break-even data with ID:', existingData.id);
        const { data, error } = await supabase
          .from('break_even_analysis')
          .update({
            fixed_costs: mappedData.fixed_costs,
            unit_variable_cost: mappedData.unit_variable_cost,
            unit_price: mappedData.unit_price,
            monthly_sales: mappedData.monthly_sales,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingData.id)
          .select()
          .single();

        if (error) {
          throw new Error(error.message);
        }
        result = data;
      } else {
        // 添加新数据
        console.log('Creating new break-even data');
        const { data, error } = await supabase
          .from('break_even_analysis')
          .insert(mappedData)
          .select()
          .single();

        if (error) {
          throw new Error(error.message);
        }
        result = data;
      }

      // Process result with our helper function
      return ensureProperties({
        ...result, 
        business_id: businessId
      });
    } catch (error: any) {
      console.error('Error saving break-even data:', error);
      return rejectWithValue(error.message);
    }
  }
);

const breakEvenSlice = createSlice({
  name: 'breakEven',
  initialState,
  reducers: {
    clearBreakEvenErrors(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // 获取数据
      .addCase(fetchBreakEvenData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBreakEvenData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.breakEvenData = action.payload;
      })
      .addCase(fetchBreakEvenData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        toast.error(`خطأ في جلب بيانات نقطة التعادل: ${action.payload}`);
      })
      
      // 保存数据
      .addCase(saveBreakEvenData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(saveBreakEvenData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.breakEvenData = action.payload;
      })
      .addCase(saveBreakEvenData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        toast.error(`خطأ في حفظ بيانات نقطة التعادل: ${action.payload}`);
      });
  }
});

export const { clearBreakEvenErrors } = breakEvenSlice.actions;
export default breakEvenSlice.reducer;
