
import React from 'react';
import { CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Search } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ProductsTableHeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onExportClick: () => void;
  hasProducts: boolean;
}

const ProductsTableHeader: React.FC<ProductsTableHeaderProps> = ({
  searchTerm,
  onSearchChange,
  onExportClick,
  hasProducts
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <CardTitle className="text-gradient">المنتجات والخدمات</CardTitle>
        <CardDescription>
          قائمة المنتجات والخدمات المرتبطة بالنشاط التجاري المختار
        </CardDescription>
      </div>
      <div className="flex gap-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                onClick={onExportClick}
                disabled={!hasProducts}
                className="hover-scale"
              >
                <Download className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>تصدير البيانات</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <div className="relative max-w-sm">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="البحث..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pr-9 input-standard"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductsTableHeader;
