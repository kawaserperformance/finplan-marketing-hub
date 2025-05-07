
import { useEffect } from 'react';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import { useProductsRedux, useProductsFilters } from '@/hooks/products';
import { NewProduct } from '@/pages/Dashboard/Products/types';

export const useProductsData = () => {
  // استخدام منتقي الأعمال التجارية
  const { 
    businesses, 
    selectedBusinessId,
    loading: loadingBusinesses,
    handleBusinessChange
  } = useBusinessSelector();
  
  // استخدام Redux للمنتجات
  const {
    products,
    loading: loadingProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    selectBusiness
  } = useProductsRedux(selectedBusinessId);
  
  // استخدام التصفية والفرز
  const {
    searchTerm,
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    filteredProducts
  } = useProductsFilters(products);

  // عند تغيير النشاط التجاري المحدد
  useEffect(() => {
    if (selectedBusinessId) {
      selectBusiness(selectedBusinessId);
    }
  }, [selectedBusinessId, selectBusiness]);

  return {
    // بيانات الأعمال والتحميل
    loading: loadingBusinesses || loadingProducts,
    businesses,
    selectedBusinessId,
    setSelectedBusinessId: handleBusinessChange,
    
    // البيانات والتصفية
    products: filteredProducts,
    allProducts: products,
    searchTerm,
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    
    // وظائف إدارة المنتجات
    addProduct,
    updateProduct,
    deleteProduct
  };
};
