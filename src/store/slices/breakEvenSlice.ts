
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
        return { ...defaultBreakEvenData, business_id: businessId };
      }
      
      return data as BreakEvenData;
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
            fixed_costs: breakEvenData.fixed_costs,
            unit_variable_cost: breakEvenData.unit_variable_cost,
            unit_price: breakEvenData.unit_price,
            monthly_sales: breakEvenData.monthly_sales,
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
            fixed_costs: breakEvenData.fixed_costs || 10000,
            unit_variable_cost: breakEvenData.unit_variable_cost || 40,
            unit_price: breakEvenData.unit_price || 100,
            monthly_sales: breakEvenData.monthly_sales || 500
          })
          .select()
          .single();

        if (error) {
          throw new Error(error.message);
        }
        result = data;
      }

      return result as BreakEvenData;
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
