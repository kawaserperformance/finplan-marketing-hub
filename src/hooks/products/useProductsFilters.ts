
import { useState, useMemo } from 'react';
import { ProductService } from '@/pages/Dashboard/Products/types';

export const useProductsFilters = (products: ProductService[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof ProductService>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // تصفية المنتجات بناءً على مصطلح البحث
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;

    return products.filter(product => {
      const searchLower = searchTerm.toLowerCase();
      return (
        product.name.toLowerCase().includes(searchLower) ||
        (product.description || '').toLowerCase().includes(searchLower)
      );
    });
  }, [products, searchTerm]);

  // ترتيب المنتجات بناءً على الحقل واتجاه الترتيب
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    sorted.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      // مقارنة القيم بناءً على نوعها
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc'
          ? aValue - bValue
          : bValue - aValue;
      }
      
      return 0;
    });
    
    return sorted;
  }, [filteredProducts, sortField, sortDirection]);

  // تبديل اتجاه الترتيب وتغيير حقل الترتيب
  const handleSort = (field: keyof ProductService) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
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
    filteredProducts: sortedProducts
  };
};
