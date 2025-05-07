
import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Pencil, Trash2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ProductService } from "../types";
import { calculateProfitMargin } from "../utils";

interface ProductsTableProps {
  products: ProductService[];
  sortField: keyof ProductService;
  sortDirection: 'asc' | 'desc';
  onSort: (field: keyof ProductService) => void;
  onEdit: (product: ProductService) => void;
  onDelete: (id: string) => void;
}

const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  sortField,
  sortDirection,
  onSort,
  onEdit,
  onDelete
}) => {
  return (
    <div className="overflow-x-auto table-container animate-fade-in">
      <Table>
        <TableHeader className="table-header">
          <TableRow>
            <TableHead className="cursor-pointer" onClick={() => onSort('name')}>
              <div className="flex items-center">
                الاسم
                {sortField === 'name' && (
                  <ArrowUpDown className="mr-1 h-4 w-4" />
                )}
              </div>
            </TableHead>
            <TableHead className="cursor-pointer" onClick={() => onSort('type')}>
              <div className="flex items-center">
                النوع
                {sortField === 'type' && (
                  <ArrowUpDown className="mr-1 h-4 w-4" />
                )}
              </div>
            </TableHead>
            <TableHead className="cursor-pointer" onClick={() => onSort('price')}>
              <div className="flex items-center">
                السعر (ريال)
                {sortField === 'price' && (
                  <ArrowUpDown className="mr-1 h-4 w-4" />
                )}
              </div>
            </TableHead>
            <TableHead className="cursor-pointer" onClick={() => onSort('cost')}>
              <div className="flex items-center">
                التكلفة (ريال)
                {sortField === 'cost' && (
                  <ArrowUpDown className="mr-1 h-4 w-4" />
                )}
              </div>
            </TableHead>
            <TableHead>هامش الربح (%)</TableHead>
            <TableHead>الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className="table-row">
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  product.type === 'منتج' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary-foreground'
                }`}>
                  {product.type || 'منتج'}
                </span>
              </TableCell>
              <TableCell>{product.price.toFixed(2)}</TableCell>
              <TableCell>{product.cost.toFixed(2)}</TableCell>
              <TableCell>
                <span className={`font-medium ${
                  calculateProfitMargin(product.price, product.cost) > 30 
                    ? 'text-green-600' 
                    : calculateProfitMargin(product.price, product.cost) > 15
                      ? 'text-amber-600'
                      : 'text-red-600'
                }`}>
                  {calculateProfitMargin(product.price, product.cost).toFixed(2)}%
                </span>
              </TableCell>
              <TableCell>
                <div className="flex space-x-2 space-x-reverse">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => onEdit(product)} className="text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover-scale">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>تعديل</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => onDelete(product.id)} className="text-destructive hover:bg-destructive/10 hover-scale">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>حذف</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductsTable;
