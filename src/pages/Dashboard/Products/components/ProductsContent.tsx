
import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ProductService } from "../types";
import { filterProducts, sortProducts, exportProductsToCSV } from "../utils";
import ProductsTableHeader from "./ProductsTableHeader";
import ProductsTable from "./ProductsTable";
import EmptyProductsState from "./EmptyProductsState";
import LoadingSpinner from "./LoadingSpinner";

interface ProductsContentProps {
  products: ProductService[];
  loading: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortField: keyof ProductService;
  sortDirection: 'asc' | 'desc';
  onSort: (field: keyof ProductService) => void;
  onEdit: (product: ProductService) => void;
  onDelete: (id: string) => void;
  onAddClick: () => void;
}

const ProductsContent: React.FC<ProductsContentProps> = ({
  products,
  loading,
  searchTerm,
  setSearchTerm,
  sortField,
  sortDirection,
  onSort,
  onEdit,
  onDelete,
  onAddClick
}) => {
  // Filter and sort products
  const filteredProducts = filterProducts(products, searchTerm);
  const sortedProducts = sortProducts(filteredProducts, sortField, sortDirection);

  // Handle export to CSV
  const handleExport = () => {
    exportProductsToCSV(products);
  };

  return (
    <Card className="hover-lift">
      <CardHeader>
        <ProductsTableHeader 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onExportClick={handleExport}
          hasProducts={products.length > 0}
        />
      </CardHeader>
      <CardContent>
        {loading ? (
          <LoadingSpinner />
        ) : products.length === 0 ? (
          <EmptyProductsState onAddProductClick={onAddClick} />
        ) : (
          <ProductsTable
            products={sortedProducts}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={onSort}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default ProductsContent;
