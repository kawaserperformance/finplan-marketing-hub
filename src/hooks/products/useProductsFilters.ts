
import { useState, useMemo } from 'react';
import { ProductService } from '@/pages/Dashboard/Products/types';

type SortField = 'name' | 'price' | 'cost' | 'profit';
type SortDirection = 'asc' | 'desc';

export const useProductsFilters = (products: ProductService[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // فلترة المنتجات حسب البحث
  const filteredProducts = useMemo(() => {
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    let filtered = products;
    
    if (searchTerm) {
      filtered = products.filter(product => 
        product.name.toLowerCase().includes(lowerSearchTerm) || 
        (product.description?.toLowerCase().includes(lowerSearchTerm)) ||
        product.type?.toLowerCase().includes(lowerSearchTerm)
      );
    }
    
    // ترتيب المنتجات
    return [...filtered].sort((a, b) => {
      let comparison = 0;
      
      switch(sortField) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'cost':
          comparison = a.cost - b.cost;
          break;
        case 'profit':
          // حساب هامش الربح لكل منتج
          const profitA = a.price - a.cost;
          const profitB = b.price - b.cost;
          comparison = profitA - profitB;
          break;
        default:
          comparison = 0;
      }
      
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [products, searchTerm, sortField, sortDirection]);

  // وظيفة التعامل مع تغيير الترتيب
  const handleSort = (field: SortField) => {
    if (field === sortField) {
      // إذا تم النقر على نفس الحقل، قم بتبديل اتجاه الترتيب
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // إذا تم النقر على حقل جديد، قم بتغيير الحقل واستعادة الترتيب التصاعدي
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return {
    searchTerm,
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    filteredProducts
  };
};
