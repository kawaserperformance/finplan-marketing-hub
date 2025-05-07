
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/api/axios';
import { toast } from 'sonner';
import { ProductService, NewProduct } from '@/pages/Dashboard/Products/types';
import { supabase } from '@/integrations/supabase/client';

interface ProductsState {
  products: ProductService[];
  selectedBusinessId: string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  selectedBusinessId: '',
  status: 'idle',
  error: null
};

// جلب المنتجات من API
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (businessId: string, { rejectWithValue }) => {
    try {
      // استخدام supabase مباشرة حتى يتم تجهيز API
      const { data, error } = await supabase
        .from('products_services')
        .select('*')
        .eq('business_id', businessId)
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }
      
      // Ensure the correct type mapping for product types
      const typedData = data?.map(item => ({
        ...item,
        // Force cast the type to the expected union type
        type: (item.type === 'منتج' || item.type === 'خدمة') ? item.type : 'منتج'
      })) as ProductService[];
      
      return typedData;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// إضافة منتج جديد
export const addProduct = createAsyncThunk(
  'products/addProduct',
  async ({ businessId, product }: { businessId: string, product: NewProduct }, { rejectWithValue }) => {
    try {
      // استخدام supabase مباشرة حتى يتم تجهيز API
      const { data, error } = await supabase
        .from('products_services')
        .insert({
          business_id: businessId,
          name: product.name,
          description: product.description,
          type: product.type,
          price: product.price,
          cost: product.cost,
        })
        .select();

      if (error) {
        throw error;
      }
      
      // Ensure proper type casting
      const newProduct = {
        ...data[0],
        type: (data[0].type === 'منتج' || data[0].type === 'خدمة') ? data[0].type : 'منتج'
      } as ProductService;
      
      return newProduct;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// تحديث منتج
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, product }: { id: string, product: NewProduct }, { rejectWithValue }) => {
    try {
      // استخدام supabase مباشرة حتى يتم تجهيز API
      const { data, error } = await supabase
        .from('products_services')
        .update({
          name: product.name,
          description: product.description,
          type: product.type,
          price: product.price,
          cost: product.cost,
        })
        .eq('id', id)
        .select();

      if (error) {
        throw error;
      }
      
      // Ensure proper type casting
      const updatedProduct = {
        ...data[0],
        type: (data[0].type === 'منتج' || data[0].type === 'خدمة') ? data[0].type : 'منتج'
      } as ProductService;
      
      return updatedProduct;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// حذف منتج
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: string, { rejectWithValue }) => {
    try {
      // استخدام supabase مباشرة حتى يتم تجهيز API
      const { error } = await supabase
        .from('products_services')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }
      
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedBusinessId: (state, action) => {
      state.selectedBusinessId = action.payload;
    },
    clearProductsErrors: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // جلب المنتجات
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = action.payload;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        toast.error(`فشل في جلب المنتجات: ${state.error}`);
      })
      
      // إضافة منتج
      .addCase(addProduct.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = [action.payload, ...state.products];
        toast.success('تمت إضافة المنتج بنجاح');
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        toast.error(`فشل في إضافة المنتج: ${state.error}`);
      })
      
      // تحديث منتج
      .addCase(updateProduct.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = state.products.map((product) => 
          product.id === action.payload.id ? action.payload : product
        );
        toast.success('تم تحديث المنتج بنجاح');
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        toast.error(`فشل في تحديث المنتج: ${state.error}`);
      })
      
      // حذف منتج
      .addCase(deleteProduct.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = state.products.filter((product) => product.id !== action.payload);
        toast.success('تم حذف المنتج بنجاح');
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        toast.error(`فشل في حذف المنتج: ${state.error}`);
      });
  }
});

export const { setSelectedBusinessId, clearProductsErrors } = productsSlice.actions;

export default productsSlice.reducer;
