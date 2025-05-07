
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  setSelectedBusinessId 
} from '@/store/slices/productsSlice';
import { RootState } from '@/store';
import { ProductService, NewProduct } from '@/pages/Dashboard/Products/types';
import { toast } from 'sonner';

export const useProductsRedux = (businessId?: string) => {
  const dispatch = useDispatch();
  const { products, status, error, selectedBusinessId } = useSelector(
    (state: RootState) => state.products
  );
  
  const [loading, setLoading] = useState<boolean>(true);

  // تحديد النشاط التجاري المحدد
  useEffect(() => {
    if (businessId) {
      dispatch(setSelectedBusinessId(businessId));
    }
  }, [businessId, dispatch]);

  // جلب المنتجات عند تغيير النشاط التجاري
  useEffect(() => {
    const loadProducts = async () => {
      if (selectedBusinessId) {
        setLoading(true);
        try {
          await dispatch(fetchProducts(selectedBusinessId) as any);
        } catch (error) {
          console.error('Error fetching products:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    loadProducts();
  }, [selectedBusinessId, dispatch]);

  // إضافة منتج جديد
  const handleAddProduct = useCallback(async (product: NewProduct): Promise<boolean> => {
    if (!selectedBusinessId) {
      toast.error('يرجى اختيار نشاط تجاري أولاً');
      return false;
    }

    try {
      await dispatch(addProduct({ businessId: selectedBusinessId, product }) as any);
      toast.success('تمت إضافة المنتج بنجاح');
      return true;
    } catch (error: any) {
      toast.error(`فشلت إضافة المنتج: ${error.message}`);
      return false;
    }
  }, [selectedBusinessId, dispatch]);

  // تعديل منتج موجود
  const handleUpdateProduct = useCallback(async (id: string, product: NewProduct): Promise<boolean> => {
    try {
      await dispatch(updateProduct({ id, product }) as any);
      toast.success('تم تحديث المنتج بنجاح');
      return true;
    } catch (error: any) {
      toast.error(`فشل تحديث المنتج: ${error.message}`);
      return false;
    }
  }, [dispatch]);

  // حذف منتج
  const handleDeleteProduct = useCallback(async (id: string): Promise<boolean> => {
    try {
      await dispatch(deleteProduct(id) as any);
      toast.success('تم حذف المنتج بنجاح');
      return true;
    } catch (error: any) {
      toast.error(`فشل حذف المنتج: ${error.message}`);
      return false;
    }
  }, [dispatch]);

  // تحديد النشاط التجاري
  const selectBusiness = useCallback((id: string) => {
    dispatch(setSelectedBusinessId(id));
  }, [dispatch]);

  return {
    products,
    loading: loading || status === 'loading',
    error,
    selectedBusinessId,
    addProduct: handleAddProduct,
    updateProduct: handleUpdateProduct,
    deleteProduct: handleDeleteProduct,
    selectBusiness
  };
};
