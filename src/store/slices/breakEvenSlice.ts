
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { BreakEvenData, BreakEvenAnalysis } from '@/types/breakEven';
import { toast } from 'sonner';

// تحديد الحالة الأولية
interface BreakEvenState {
  breakEvenData: BreakEvenData | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: BreakEvenState = {
  breakEvenData: null,
  status: 'idle',
  error: null
};

// تحويل من نموذج API إلى نموذج المكون
const transformApiToComponentData = (apiData: BreakEvenAnalysis): BreakEvenData => {
  return {
    id: apiData.id,
    fixedCosts: apiData.fixed_costs,
    unitPrice: apiData.unit_price,
    unitVariableCost: apiData.unit_variable_cost,
    monthlySales: apiData.monthly_sales
  };
};

// تحويل من نموذج المكون إلى نموذج API
const transformComponentToApiData = (componentData: BreakEvenData, businessId: string): Partial<BreakEvenAnalysis> => {
  return {
    id: componentData.id,
    business_id: businessId,
    fixed_costs: componentData.fixedCosts,
    unit_price: componentData.unitPrice,
    unit_variable_cost: componentData.unitVariableCost,
    monthly_sales: componentData.monthlySales
  };
};

// جلب بيانات نقطة التعادل
export const fetchBreakEvenData = createAsyncThunk(
  'breakEven/fetchData',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/breakeven/${businessId}`);
      return transformApiToComponentData(response.data);
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في جلب بيانات نقطة التعادل');
    }
  }
);

// حفظ بيانات نقطة التعادل
export const saveBreakEvenData = createAsyncThunk(
  'breakEven/saveData',
  async ({ 
    businessId, 
    breakEvenData 
  }: { 
    businessId: string; 
    breakEvenData: Partial<BreakEvenData>;
  }, { rejectWithValue }) => {
    try {
      const payload = transformComponentToApiData(breakEvenData as BreakEvenData, businessId);
      
      let response;
      if (breakEvenData.id) {
        response = await api.put(`/breakeven/${breakEvenData.id}`, payload);
      } else {
        response = await api.post('/breakeven', payload);
      }
      
      return transformApiToComponentData(response.data);
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في حفظ بيانات نقطة التعادل');
    }
  }
);

const breakEvenSlice = createSlice({
  name: 'breakEven',
  initialState,
  reducers: {
    clearBreakEvenErrors: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // جلب بيانات نقطة التعادل
      .addCase(fetchBreakEvenData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBreakEvenData.fulfilled, (state, action: PayloadAction<BreakEvenData>) => {
        state.status = 'succeeded';
        state.breakEvenData = action.payload;
      })
      .addCase(fetchBreakEvenData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // حفظ بيانات نقطة التعادل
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
      });
  }
});

export const { clearBreakEvenErrors } = breakEvenSlice.actions;
export default breakEvenSlice.reducer;
