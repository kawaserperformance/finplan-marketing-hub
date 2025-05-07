
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { BreakEvenData, defaultBreakEvenData } from '@/types/breakEven';

// تعريف نوع الحالة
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

// دالة مساعدة لضمان وجود جميع الخصائص بكلا التنسيقين
const ensureProperties = (data: Partial<BreakEvenData>): BreakEvenData => {
  const result = { ...data } as BreakEvenData;
  
  // ضمان وجود الخصائص بتنسيق camelCase من snake_case
  result.fixedCosts = data.fixed_costs ?? data.fixedCosts ?? defaultBreakEvenData.fixed_costs;
  result.unitPrice = data.unit_price ?? data.unitPrice ?? defaultBreakEvenData.unit_price;
  result.unitVariableCost = data.unit_variable_cost ?? data.unitVariableCost ?? defaultBreakEvenData.unit_variable_cost;
  result.monthlySales = data.monthly_sales ?? data.monthlySales ?? defaultBreakEvenData.monthly_sales;
  
  // ضمان وجود الخصائص بتنسيق snake_case من camelCase
  result.fixed_costs = data.fixed_costs ?? data.fixedCosts ?? defaultBreakEvenData.fixed_costs;
  result.unit_price = data.unit_price ?? data.unitPrice ?? defaultBreakEvenData.unit_price;
  result.unit_variable_cost = data.unit_variable_cost ?? data.unitVariableCost ?? defaultBreakEvenData.unit_variable_cost;
  result.monthly_sales = data.monthly_sales ?? data.monthlySales ?? defaultBreakEvenData.monthly_sales;
  
  // ضمان وجود business_id
  result.business_id = data.business_id || '';
  
  return result;
};

// جلب البيانات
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
      
      // إذا لم يتم العثور على بيانات، استخدام القيم الافتراضية
      if (!data) {
        const defaultData = ensureProperties({
          ...defaultBreakEvenData,
          business_id: businessId
        });
        console.log('No break-even data found, using default data:', defaultData);
        return defaultData;
      }
      
      // معالجة البيانات لضمان توافق التنسيقات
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

// حفظ البيانات
export const saveBreakEvenData = createAsyncThunk(
  'breakEven/saveData',
  async ({ businessId, breakEvenData }: { businessId: string; breakEvenData: Partial<BreakEvenData> }, { rejectWithValue }) => {
    try {
      console.log('Saving break-even data for business:', businessId, breakEvenData);
      
      // التأكد من وجود business_id
      if (!businessId) {
        throw new Error('Business ID is required');
      }
      
      // تحويل الخصائص إلى التنسيق المناسب للقاعدة
      const mappedData = {
        business_id: businessId,
        fixed_costs: breakEvenData.fixedCosts ?? breakEvenData.fixed_costs ?? defaultBreakEvenData.fixed_costs,
        unit_price: breakEvenData.unitPrice ?? breakEvenData.unit_price ?? defaultBreakEvenData.unit_price,
        unit_variable_cost: breakEvenData.unitVariableCost ?? breakEvenData.unit_variable_cost ?? defaultBreakEvenData.unit_variable_cost,
        monthly_sales: breakEvenData.monthlySales ?? breakEvenData.monthly_sales ?? defaultBreakEvenData.monthly_sales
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
        // إضافة بيانات جديدة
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

      // معالجة النتيجة باستخدام دالة المساعدة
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
