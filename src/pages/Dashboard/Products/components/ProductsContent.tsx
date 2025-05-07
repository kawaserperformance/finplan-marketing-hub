
import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ProductService } from "../types";
import { exportProductsToCSV } from "../utils";
import ProductsTableHeader from "./ProductsTableHeader";
import ProductsTable from "./ProductsTable";
import EmptyProductsState from "./EmptyProductsState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

interface ProductsContentProps {
  products: ProductService[];
  loading: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortField: keyof ProductService;
  sortDirection: 'asc' | 'desc';
  onSort: (field: keyof ProductService) => void;
  onEdit: (product: ProductService) => void;
  onDelete: (id: string) => Promise<boolean>;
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
          <div className="flex justify-center py-6">
            <LoadingSpinner size="medium" />
          </div>
        ) : products.length === 0 ? (
          <EmptyProductsState onAddProductClick={onAddClick} />
        ) : (
          <ProductsTable
            products={products}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={onSort}
            onEdit={onEdit}
            onDelete={onDelete}
            formatCurrency={(amount) => `${amount}`} // Placeholder, will be updated by parent
          />
        )}
      </CardContent>
    </Card>
  );
};

export default ProductsContent;
