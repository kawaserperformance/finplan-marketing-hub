
import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  setSelectedBusinessId,
  clearProductsErrors
} from '@/store/slices/productsSlice';
import { toast } from 'sonner';
import { NewProduct } from '@/pages/Dashboard/Products/types';

export const useProductsRedux = (initialBusinessId: string = '') => {
  const dispatch = useAppDispatch();
  
  const { 
    products, 
    selectedBusinessId,
    status, 
    error 
  } = useAppSelector(state => state.products);

  // تعيين معرف النشاط التجاري
  useEffect(() => {
    if (initialBusinessId && initialBusinessId !== selectedBusinessId) {
      dispatch(setSelectedBusinessId(initialBusinessId));
    }
  }, [dispatch, initialBusinessId, selectedBusinessId]);

  // جلب المنتجات عند تغير معرف النشاط التجاري
  useEffect(() => {
    if (selectedBusinessId) {
      dispatch(fetchProducts(selectedBusinessId));
    }
    
    // تنظيف الأخطاء عند الخروج من الصفحة
    return () => {
      dispatch(clearProductsErrors());
    };
  }, [dispatch, selectedBusinessId]);

  // إضافة منتج جديد
  const handleAddProduct = async (product: NewProduct) => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return false;
    }
    
    const resultAction = await dispatch(addProduct({ businessId: selectedBusinessId, product }));
    return addProduct.fulfilled.match(resultAction);
  };

  // تحديث منتج
  const handleUpdateProduct = async (id: string, product: NewProduct) => {
    const resultAction = await dispatch(updateProduct({ id, product }));
    return updateProduct.fulfilled.match(resultAction);
  };

  // حذف منتج
  const handleDeleteProduct = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج/الخدمة؟')) {
      const resultAction = await dispatch(deleteProduct(id));
      return deleteProduct.fulfilled.match(resultAction);
    }
    return false;
  };

  // تغيير النشاط التجاري المحدد
  const handleSelectBusiness = (businessId: string) => {
    dispatch(setSelectedBusinessId(businessId));
  };

  return {
    products,
    selectedBusinessId,
    loading: status === 'loading',
    error,
    addProduct: handleAddProduct,
    updateProduct: handleUpdateProduct,
    deleteProduct: handleDeleteProduct,
    selectBusiness: handleSelectBusiness
  };
};
