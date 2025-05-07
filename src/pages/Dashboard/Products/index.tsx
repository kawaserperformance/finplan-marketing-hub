
import { useState } from 'react';
import { ProductService, NewProduct } from './types';
import { useBusinesses } from './hooks/useBusinesses';
import { useProducts } from './hooks/useProducts';

import ProductsHeader from './components/ProductsHeader';
import NoBusinessState from './components/NoBusinessState';
import BusinessSelector from './components/BusinessSelector';
import ProductsContent from './components/ProductsContent';
import ProductFormDialog from './components/ProductFormDialog';
import LoadingSpinner from './components/LoadingSpinner';

const Products = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductService | null>(null);
  
  // Custom hooks for business and product data
  const { 
    businesses, 
    selectedBusinessId, 
    setSelectedBusinessId, 
    loading: businessesLoading, 
    hasBusinesses 
  } = useBusinesses();
  
  const { 
    products, 
    loading: productsLoading, 
    searchTerm, 
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    addProduct,
    updateProduct,
    deleteProduct 
  } = useProducts(selectedBusinessId);

  // Dialog handlers
  const openAddDialog = () => {
    setEditingProduct(null);
    setOpenDialog(true);
  };

  const openEditDialog = (product: ProductService) => {
    setEditingProduct(product);
    setOpenDialog(true);
  };

  const handleSaveProduct = async (productData: NewProduct) => {
    let success = false;
    
    if (editingProduct) {
      success = await updateProduct(editingProduct.id, productData);
    } else {
      success = await addProduct(productData);
    }
    
    if (success) {
      setOpenDialog(false);
      setEditingProduct(null);
    }
  };

  if (businessesLoading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse-brand rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <ProductsHeader />

      {!hasBusinesses ? (
        <NoBusinessState />
      ) : (
        <>
          <BusinessSelector 
            businesses={businesses}
            selectedBusinessId={selectedBusinessId}
            onBusinessChange={setSelectedBusinessId}
            onAddProductClick={openAddDialog}
          />

          {selectedBusinessId && (
            <ProductsContent 
              products={products}
              loading={productsLoading}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
              onEdit={openEditDialog}
              onDelete={deleteProduct}
              onAddClick={openAddDialog}
            />
          )}

          <ProductFormDialog 
            open={openDialog}
            onOpenChange={setOpenDialog}
            editingProduct={editingProduct}
            onSave={handleSaveProduct}
          />
        </>
      )}
    </div>
  );
};

export default Products;
