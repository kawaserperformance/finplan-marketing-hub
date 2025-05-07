
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface ProductsHeaderProps {
  selectedBusinessId: string;
  onAddClick: () => void;
}

const ProductsHeader: React.FC<ProductsHeaderProps> = ({ selectedBusinessId, onAddClick }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">المنتجات والخدمات</h2>
        <p className="text-muted-foreground mt-1">
          إدارة المنتجات والخدمات التي تقدمها لعملائك
        </p>
      </div>
      <Button onClick={onAddClick} className="flex items-center gap-2">
        <Plus className="h-4 w-4" />
        إضافة منتج/خدمة
      </Button>
    </div>
  );
};

export default ProductsHeader;
