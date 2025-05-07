
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { BreakEvenData, defaultBreakEvenData } from '@/types/breakEven';

// تعريف النوع للحالة الأولية
interface BreakEvenState {
  breakEvenData: BreakEvenData | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// الحالة الأولية
const initialState: BreakEvenState = {
  breakEvenData: null,
  status: 'idle',
  error: null
};

// جلب بيانات نقطة التعادل
export const fetchBreakEvenData = createAsyncThunk(
  'breakEven/fetchData',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase
        .from('break_even_analysis')
        .select('*')
        .eq('business_id', businessId)
        .maybeSingle();

      if (error) {
        throw new Error(error.message);
      }
      
      // إذا لم يتم العثور على بيانات، نعيد البيانات الافتراضية
      if (!data) {
        const defaultData = {
          ...defaultBreakEvenData,
          business_id: businessId
        };
        
        return defaultData;
      }
      
      // Add camelCase properties for component compatibility
      const processedData = {
        ...data,
        fixedCosts: data.fixed_costs,
        unitPrice: data.unit_price,
        unitVariableCost: data.unit_variable_cost,
        monthlySales: data.monthly_sales
      };
      
      return processedData as BreakEvenData;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// حفظ بيانات نقطة التعادل
export const saveBreakEvenData = createAsyncThunk(
  'breakEven/saveData',
  async ({ businessId, breakEvenData }: { businessId: string; breakEvenData: Partial<BreakEvenData> }, { rejectWithValue }) => {
    try {
      // Map camelCase to snake_case if needed
      const mappedData: Partial<BreakEvenData> = {
        ...(breakEvenData.fixedCosts !== undefined ? { fixed_costs: breakEvenData.fixedCosts } : {}),
        ...(breakEvenData.unitPrice !== undefined ? { unit_price: breakEvenData.unitPrice } : {}),
        ...(breakEvenData.unitVariableCost !== undefined ? { unit_variable_cost: breakEvenData.unitVariableCost } : {}),
        ...(breakEvenData.monthlySales !== undefined ? { monthly_sales: breakEvenData.monthlySales } : {}),
        ...(breakEvenData.fixed_costs !== undefined ? { fixed_costs: breakEvenData.fixed_costs } : {}),
        ...(breakEvenData.unit_price !== undefined ? { unit_price: breakEvenData.unit_price } : {}),
        ...(breakEvenData.unit_variable_cost !== undefined ? { unit_variable_cost: breakEvenData.unit_variable_cost } : {}),
        ...(breakEvenData.monthly_sales !== undefined ? { monthly_sales: breakEvenData.monthly_sales } : {})
      };
      
      // التحقق مما إذا كانت البيانات موجودة بالفعل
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
        // تحديث البيانات الموجودة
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
        // إضافة بيانات جديدة
        const { data, error } = await supabase
          .from('break_even_analysis')
          .insert({
            business_id: businessId,
            fixed_costs: mappedData.fixed_costs || defaultBreakEvenData.fixed_costs,
            unit_variable_cost: mappedData.unit_variable_cost || defaultBreakEvenData.unit_variable_cost,
            unit_price: mappedData.unit_price || defaultBreakEvenData.unit_price,
            monthly_sales: mappedData.monthly_sales || defaultBreakEvenData.monthly_sales
          })
          .select()
          .single();

        if (error) {
          throw new Error(error.message);
        }
        result = data;
      }

      // Add camelCase properties for component compatibility
      const processedResult = {
        ...result,
        fixedCosts: result.fixed_costs,
        unitPrice: result.unit_price,
        unitVariableCost: result.unit_variable_cost,
        monthlySales: result.monthly_sales
      };

      return processedResult as BreakEvenData;
    } catch (error: any) {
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
      // جلب البيانات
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
      
      // حفظ البيانات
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
