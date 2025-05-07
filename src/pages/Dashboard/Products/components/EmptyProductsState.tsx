
import React from 'react';
import { Button } from "@/components/ui/button";
import { Info, Plus } from "lucide-react";

interface EmptyProductsStateProps {
  onAddProductClick: () => void;
}

const EmptyProductsState: React.FC<EmptyProductsStateProps> = ({ onAddProductClick }) => {
  return (
    <div className="text-center py-12 bg-muted/10 rounded-lg border border-dashed border-muted animate-fade-in">
      <Info className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
      <p className="mt-4 text-lg font-medium">لا توجد منتجات أو خدمات لهذا النشاط التجاري</p>
      <p className="mt-2 text-muted-foreground">أضف منتجاتك وخدماتك لتتمكن من إدارتها وتحليلها</p>
      <Button onClick={onAddProductClick} className="mt-6 bg-primary text-white hover-glow">
        <Plus className="ml-2 h-4 w-4" /> إضافة منتج/خدمة
      </Button>
    </div>
  );
};

export default EmptyProductsState;
