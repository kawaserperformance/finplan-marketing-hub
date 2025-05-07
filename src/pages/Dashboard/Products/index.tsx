
import React, { useState } from 'react';
import { useProductsData } from '@/hooks/useProductsData';
import ProductsHeader from './components/ProductsHeader';
import ProductsContent from './components/ProductsContent';
import ProductFormDialog from './components/ProductFormDialog';
import NoBusinessState from './components/NoBusinessState';
import { ProductService, NewProduct } from './types';

const Products = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductService | null>(null);
  
  const { 
    loading, 
    businesses,
    selectedBusinessId,
    setSelectedBusinessId,
    products,
    searchTerm,
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    addProduct,
    updateProduct,
    deleteProduct
  } = useProductsData();

  const handleOpenForm = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleEditProduct = (product: ProductService) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleSaveProduct = async (product: NewProduct) => {
    let success = false;
    
    if (editingProduct) {
      success = await updateProduct(editingProduct.id, product);
    } else {
      success = await addProduct(product);
    }
    
    if (success) {
      handleCloseForm();
      return true;
    }
    return false;
  };

  if (businesses.length === 0) {
    return <NoBusinessState />;
  }

  return (
    <div className="space-y-6">
      <ProductsHeader 
        onAddClick={handleOpenForm}
        selectedBusinessId={selectedBusinessId} 
      />

      <ProductsContent
        products={products}
        loading={loading}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
        onEdit={handleEditProduct}
        onDelete={deleteProduct}
        onAddClick={handleOpenForm}
      />

      <ProductFormDialog
        open={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSaveProduct}
        product={editingProduct}
      />
    </div>
  );
};

export default Products;
