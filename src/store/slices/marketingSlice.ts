
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { MarketingStrategyInfo, MarketingCost, MarketingCostCategory } from '@/types/marketing';
import { toast } from 'sonner';

// تحديد الحالة الأولية
interface MarketingState {
  marketingStrategy: MarketingStrategyInfo | null;
  marketingCosts: MarketingCost[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: MarketingState = {
  marketingStrategy: null,
  marketingCosts: [],
  status: 'idle',
  error: null
};

// جلب استراتيجية التسويق
export const fetchMarketingStrategy = createAsyncThunk(
  'marketing/fetchStrategy',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/marketing/strategy/${businessId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في جلب استراتيجية التسويق');
    }
  }
);

// حفظ استراتيجية التسويق
export const saveMarketingStrategy = createAsyncThunk(
  'marketing/saveStrategy',
  async ({ 
    businessId, 
    strategyId, 
    strategyData 
  }: { 
    businessId: string; 
    strategyId?: string; 
    strategyData: Partial<MarketingStrategyInfo>; 
  }, { rejectWithValue }) => {
    try {
      let response;
      if (strategyId) {
        response = await api.put(`/marketing/strategy/${strategyId}`, strategyData);
      } else {
        response = await api.post(`/marketing/strategy`, {
          business_id: businessId,
          ...strategyData
        });
      }
      toast.success('تم حفظ استراتيجية التسويق بنجاح');
      return response.data;
    } catch (error: any) {
      toast.error(`فشل في حفظ استراتيجية التسويق: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في حفظ استراتيجية التسويق');
    }
  }
);

// جلب تكاليف التسويق
export const fetchMarketingCosts = createAsyncThunk(
  'marketing/fetchCosts',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/marketing/costs/${businessId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في جلب تكاليف التسويق');
    }
  }
);

// إضافة تكلفة تسويق جديدة
export const addMarketingCost = createAsyncThunk(
  'marketing/addCost',
  async ({ 
    businessId, 
    costData 
  }: { 
    businessId: string; 
    costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>; 
  }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/marketing/costs`, {
        business_id: businessId,
        ...costData
      });
      toast.success('تم إضافة تكلفة التسويق بنجاح');
      return response.data;
    } catch (error: any) {
      toast.error(`فشل في إضافة تكلفة التسويق: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في إضافة تكلفة التسويق');
    }
  }
);

// تحديث تكلفة تسويق
export const updateMarketingCost = createAsyncThunk(
  'marketing/updateCost',
  async ({ 
    id, 
    costData 
  }: { 
    id: string; 
    costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>; 
  }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/marketing/costs/${id}`, costData);
      toast.success('تم تحديث تكلفة التسويق بنجاح');
      return { id, ...response.data };
    } catch (error: any) {
      toast.error(`فشل في تحديث تكلفة التسويق: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في تحديث تكلفة التسويق');
    }
  }
);

// حذف تكلفة تسويق
export const deleteMarketingCost = createAsyncThunk(
  'marketing/deleteCost',
  async (id: string, { rejectWithValue }) => {
    try {
      await api.delete(`/marketing/costs/${id}`);
      toast.success('تم حذف تكلفة التسويق بنجاح');
      return id;
    } catch (error: any) {
      toast.error(`فشل في حذف تكلفة التسويق: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في حذف تكلفة التسويق');
    }
  }
);

const marketingSlice = createSlice({
  name: 'marketing',
  initialState,
  reducers: {
    clearMarketingErrors: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // جلب استراتيجية التسويق
      .addCase(fetchMarketingStrategy.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMarketingStrategy.fulfilled, (state, action: PayloadAction<any>) => {
        state.status = 'succeeded';
        state.marketingStrategy = action.payload.marketingInfo;
        state.marketingCosts = action.payload.marketingCosts || [];
      })
      .addCase(fetchMarketingStrategy.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // حفظ استراتيجية التسويق
      .addCase(saveMarketingStrategy.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(saveMarketingStrategy.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.marketingStrategy = action.payload;
      })
      .addCase(saveMarketingStrategy.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // جلب تكاليف التسويق
      .addCase(fetchMarketingCosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMarketingCosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.marketingCosts = action.payload;
      })
      .addCase(fetchMarketingCosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // إضافة تكلفة تسويق جديدة
      .addCase(addMarketingCost.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addMarketingCost.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.marketingCosts.unshift(action.payload);
      })
      .addCase(addMarketingCost.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // تحديث تكلفة تسويق
      .addCase(updateMarketingCost.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateMarketingCost.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const index = state.marketingCosts.findIndex(cost => cost.id === action.payload.id);
        if (index !== -1) {
          state.marketingCosts[index] = action.payload;
        }
      })
      .addCase(updateMarketingCost.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // حذف تكلفة تسويق
      .addCase(deleteMarketingCost.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteMarketingCost.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.marketingCosts = state.marketingCosts.filter(cost => cost.id !== action.payload);
      })
      .addCase(deleteMarketingCost.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  }
});

export const { clearMarketingErrors } = marketingSlice.actions;
export default marketingSlice.reducer;
