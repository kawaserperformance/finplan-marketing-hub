
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { FinancialPlanInfo, CostBreakdown, Product } from '@/components/Financial/types';
import { toast } from 'sonner';

// تحديد الحالة الأولية
interface FinanceState {
  financialInfo: FinancialPlanInfo | null;
  products: Product[];
  costBreakdown: CostBreakdown;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: FinanceState = {
  financialInfo: null,
  products: [],
  costBreakdown: {
    rent: 0,
    utilities: 0,
    salaries: 0,
    marketing: 0,
    other: 0,
  },
  status: 'idle',
  error: null
};

// جلب البيانات المالية
export const fetchFinancialInfo = createAsyncThunk(
  'finance/fetchInfo',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/finance/info/${businessId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في جلب البيانات المالية');
    }
  }
);

// حفظ البيانات المالية
export const saveFinancialInfo = createAsyncThunk(
  'finance/saveInfo',
  async ({ 
    businessId, 
    financialData, 
    costData 
  }: { 
    businessId: string; 
    financialData: Partial<FinancialPlanInfo>; 
    costData: CostBreakdown;
  }, { rejectWithValue }) => {
    try {
      const payload = {
        business_id: businessId,
        ...financialData,
        cost_breakdown: costData
      };
      
      let response;
      if (financialData.id) {
        response = await api.put(`/finance/info/${financialData.id}`, payload);
      } else {
        response = await api.post('/finance/info', payload);
      }
      
      toast.success('تم حفظ البيانات المالية بنجاح');
      return response.data;
    } catch (error: any) {
      toast.error(`فشل في حفظ البيانات المالية: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في حفظ البيانات المالية');
    }
  }
);

// جلب المنتجات
export const fetchProducts = createAsyncThunk(
  'finance/fetchProducts',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/products/${businessId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في جلب المنتجات');
    }
  }
);

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    updateCostBreakdown: (state, action: PayloadAction<CostBreakdown>) => {
      state.costBreakdown = action.payload;
    },
    clearFinanceErrors: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // جلب البيانات المالية
      .addCase(fetchFinancialInfo.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchFinancialInfo.fulfilled, (state, action: PayloadAction<any>) => {
        state.status = 'succeeded';
        state.financialInfo = action.payload.financialInfo;
        if (action.payload.costBreakdown) {
          state.costBreakdown = action.payload.costBreakdown;
        }
      })
      .addCase(fetchFinancialInfo.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // حفظ البيانات المالية
      .addCase(saveFinancialInfo.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(saveFinancialInfo.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.financialInfo = action.payload;
      })
      .addCase(saveFinancialInfo.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // جلب المنتجات
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  }
});

export const { updateCostBreakdown, clearFinanceErrors } = financeSlice.actions;
export default financeSlice.reducer;
