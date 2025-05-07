
import React, { useState } from 'react';
import { useProductsData } from '@/hooks/useProductsData';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';
import { ProductService, NewProduct } from './types';
import ProductsHeader from './components/ProductsHeader';
import ProductsTable from './components/ProductsTable';
import ProductFormDialog from './components/ProductFormDialog';
import { useIsMobile } from '@/hooks/use-mobile';
import ProductsGrid from './components/ProductsGrid';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import EmptyBusinessState from '@/components/Financial/EmptyBusinessState';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';

const Products = () => {
  // استخدام hook لإدارة بيانات المنتجات
  const {
    loading,
    products,
    selectedBusinessId,
    setSelectedBusinessId,
    searchTerm,
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    addProduct,
    updateProduct,
    deleteProduct
  } = useProductsData();

  // استخدام hook للعملة
  const { format: formatCurrency } = useCurrencyFormat();
  
  // معرفة حجم الشاشة لعرض التصميم المناسب
  const isMobile = useIsMobile();
  
  // حالة المشاهدة (جدول أو شبكة)
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  
  // حالة نافذة إضافة/تعديل المنتج
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductService | null>(null);
  
  // فتح نافذة إضافة منتج جديد
  const handleAddClick = () => {
    setSelectedProduct(null);
    setFormDialogOpen(true);
  };
  
  // فتح نافذة تعديل منتج
  const handleEditProduct = (product: ProductService) => {
    setSelectedProduct(product);
    setFormDialogOpen(true);
  };
  
  // معالجة حفظ المنتج (إضافة أو تعديل)
  const handleSaveProduct = async (productData: NewProduct): Promise<boolean> => {
    let success = false;
    
    if (selectedProduct) {
      // تعديل منتج موجود
      success = await updateProduct(selectedProduct.id, productData);
    } else {
      // إضافة منتج جديد
      success = await addProduct(productData);
    }
    
    if (success) {
      setFormDialogOpen(false);
    }
    
    return success;
  };
  
  // إذا لم يتم اختيار نشاط تجاري بعد
  if (!selectedBusinessId) {
    return (
      <EmptyBusinessState 
        title="إدارة المنتجات"
        description="يرجى اختيار نشاط تجاري أولاً لعرض وإدارة المنتجات والخدمات الخاصة به."
        onBusinessChange={setSelectedBusinessId}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ProductsHeader 
        selectedBusinessId={selectedBusinessId}
        onAddClick={handleAddClick}
      />
      
      {loading ? (
        <Card>
          <CardContent className="flex justify-center items-center h-36 p-6">
            <LoadingSpinner size="medium" />
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="relative w-full sm:w-64">
              <Input
                placeholder="بحث عن المنتجات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className="h-9 w-9"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('table')}
                className="h-9 w-9"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {viewMode === 'table' && !isMobile ? (
            <ProductsTable
              products={products}
              formatCurrency={formatCurrency}
              onEdit={handleEditProduct}
              onDelete={deleteProduct}
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
            />
          ) : (
            <ProductsGrid
              products={products}
              formatCurrency={formatCurrency}
              onEdit={handleEditProduct}
              onDelete={deleteProduct}
            />
          )}
        </>
      )}
      
      <ProductFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        onClose={() => setFormDialogOpen(false)}
        onSave={handleSaveProduct}
        product={selectedProduct}
      />
    </div>
  );
};

export default Products;
