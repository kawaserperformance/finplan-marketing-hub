
import { ProductService } from "./types";

// Calculate profit margin
export const calculateProfitMargin = (price: number, cost: number): number => {
  if (cost === 0) return 0;
  return ((price - cost) / price) * 100;
};

// Filter products by search term
export const filterProducts = (
  products: ProductService[],
  searchTerm: string
): ProductService[] => {
  if (!searchTerm) return products;
  
  return products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );
};

// Sort products by field
export const sortProducts = (
  products: ProductService[],
  sortField: keyof ProductService,
  sortDirection: 'asc' | 'desc'
): ProductService[] => {
  return [...products].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    } else {
      // For numeric values
      const numA = Number(aValue) || 0;
      const numB = Number(bValue) || 0;
      return sortDirection === 'asc' ? numA - numB : numB - numA;
    }
  });
};

// Export products to CSV
export const exportProductsToCSV = (products: ProductService[]): void => {
  if (products.length === 0) return;
  
  const headers = 'الاسم,النوع,السعر (ريال),التكلفة (ريال),هامش الربح (%),الوصف\n';
  const csvContent = products.map(product => (
    `"${product.name}","${product.type || 'منتج'}",${product.price},${product.cost},${calculateProfitMargin(product.price, product.cost).toFixed(2)},"${product.description || ''}"`
  )).join('\n');
  
  const blob = new Blob(['\uFEFF' + headers + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `المنتجات-والخدمات-${new Date().toLocaleDateString()}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
