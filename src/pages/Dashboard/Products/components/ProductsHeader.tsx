
import React from 'react';
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

interface ProductsHeaderProps {
  selectedBusinessId?: string;
  onAddClick: () => void;
}

const ProductsHeader: React.FC<ProductsHeaderProps> = ({ selectedBusinessId, onAddClick }) => {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-transparent p-6 rounded-lg border border-border mb-6 flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold">المنتجات والخدمات</h1>
        <p className="text-muted-foreground mt-2">إدارة المنتجات والخدمات الخاصة بنشاطك التجاري</p>
      </div>
      <Button 
        onClick={onAddClick} 
        className="bg-primary hover:bg-primary/90 text-white btn-primary"
        disabled={!selectedBusinessId}
      >
        <PlusCircle className="ms-2 h-4 w-4" /> إضافة منتج/خدمة
      </Button>
    </div>
  );
};

export default ProductsHeader;
