
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { Business } from '@/services/businessesService';
import { toast } from 'sonner';

// تحديد الحالة الأولية
interface BusinessState {
  businesses: Business[];
  selectedBusiness: Business | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: BusinessState = {
  businesses: [],
  selectedBusiness: null,
  status: 'idle',
  error: null
};

// استرجاع قائمة الأعمال التجارية للمستخدم
export const fetchBusinesses = createAsyncThunk(
  'business/fetchBusinesses',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/business/list');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في استرجاع قائمة الأعمال التجارية');
    }
  }
);

// استرجاع معلومات نشاط تجاري واحد
export const fetchBusinessById = createAsyncThunk(
  'business/fetchBusinessById',
  async (businessId: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/business/${businessId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'فشل في استرجاع معلومات النشاط التجاري');
    }
  }
);

// إضافة نشاط تجاري جديد
export const addBusiness = createAsyncThunk(
  'business/addBusiness',
  async (businessData: Omit<Business, 'id' | 'user_id' | 'created_at' | 'updated_at'>, { rejectWithValue }) => {
    try {
      const response = await api.post('/business/add', businessData);
      toast.success('تم إضافة النشاط التجاري بنجاح');
      return response.data;
    } catch (error: any) {
      toast.error(`فشل في إضافة النشاط التجاري: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في إضافة النشاط التجاري');
    }
  }
);

// تحديث نشاط تجاري
export const updateBusiness = createAsyncThunk(
  'business/updateBusiness',
  async ({ id, businessData }: { id: string; businessData: Partial<Business> }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/business/${id}`, businessData);
      toast.success('تم تحديث النشاط التجاري بنجاح');
      return response.data;
    } catch (error: any) {
      toast.error(`فشل في تحديث النشاط التجاري: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في تحديث النشاط التجاري');
    }
  }
);

// حذف نشاط تجاري
export const deleteBusiness = createAsyncThunk(
  'business/deleteBusiness',
  async (businessId: string, { rejectWithValue }) => {
    try {
      await api.delete(`/business/${businessId}`);
      toast.success('تم حذف النشاط التجاري بنجاح');
      return businessId;
    } catch (error: any) {
      toast.error(`فشل في حذف النشاط التجاري: ${error.message}`);
      return rejectWithValue(error.message || 'فشل في حذف النشاط التجاري');
    }
  }
);

const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    setSelectedBusiness: (state, action: PayloadAction<string | null>) => {
      if (action.payload === null) {
        state.selectedBusiness = null;
      } else {
        state.selectedBusiness = state.businesses.find(b => b.id === action.payload) || null;
      }
    },
    clearBusinessErrors: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // جلب قائمة الأعمال التجارية
      .addCase(fetchBusinesses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBusinesses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.businesses = action.payload;
        if (state.businesses.length > 0 && !state.selectedBusiness) {
          state.selectedBusiness = state.businesses[0];
        }
      })
      .addCase(fetchBusinesses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // جلب نشاط تجاري واحد
      .addCase(fetchBusinessById.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBusinessById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedBusiness = action.payload;
      })
      .addCase(fetchBusinessById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // إضافة نشاط تجاري جديد
      .addCase(addBusiness.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addBusiness.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.businesses.unshift(action.payload);
        state.selectedBusiness = action.payload;
      })
      .addCase(addBusiness.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // تحديث نشاط تجاري
      .addCase(updateBusiness.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateBusiness.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const index = state.businesses.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.businesses[index] = action.payload;
        }
        if (state.selectedBusiness?.id === action.payload.id) {
          state.selectedBusiness = action.payload;
        }
      })
      .addCase(updateBusiness.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      
      // حذف نشاط تجاري
      .addCase(deleteBusiness.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteBusiness.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.businesses = state.businesses.filter(b => b.id !== action.payload);
        if (state.selectedBusiness?.id === action.payload) {
          state.selectedBusiness = state.businesses.length > 0 ? state.businesses[0] : null;
        }
      })
      .addCase(deleteBusiness.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  }
});

export const { setSelectedBusiness, clearBusinessErrors } = businessSlice.actions;
export default businessSlice.reducer;
