
import React from 'react';
import { ProductService } from '../types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, SortAsc, SortDesc } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { calculateProfitMargin } from '../utils';

interface ProductsTableProps {
  products: ProductService[];
  onEdit: (product: ProductService) => void;
  onDelete: (id: string) => Promise<boolean>;
  formatCurrency: (amount: number) => string;
  sortField: string;
  sortDirection: 'asc' | 'desc';
  onSort: (field: any) => void;
}

const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  onEdit,
  onDelete,
  formatCurrency,
  sortField,
  sortDirection,
  onSort
}) => {
  // مكون للترتيب بالنقر على العنوان
  const SortIndicator = ({ field }: { field: string }) => {
    if (field !== sortField) return null;
    
    return sortDirection === 'asc' ? (
      <SortAsc className="inline-block h-4 w-4 ms-1" />
    ) : (
      <SortDesc className="inline-block h-4 w-4 ms-1" />
    );
  };
  
  // عنصر قابل للترتيب بالضغط عليه
  const SortableHeader = ({ field, children }: { field: any; children: React.ReactNode }) => (
    <div 
      className="flex items-center cursor-pointer" 
      onClick={() => onSort(field)}
    >
      {children}
      <SortIndicator field={field} />
    </div>
  );

  return (
    <div className="border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <SortableHeader field="name">الاسم</SortableHeader>
            </TableHead>
            <TableHead>النوع</TableHead>
            <TableHead>الوصف</TableHead>
            <TableHead className="text-right">
              <SortableHeader field="price">السعر</SortableHeader>
            </TableHead>
            <TableHead className="text-right">
              <SortableHeader field="cost">التكلفة</SortableHeader>
            </TableHead>
            <TableHead className="text-right">
              <SortableHeader field="profit">هامش الربح</SortableHeader>
            </TableHead>
            <TableHead className="w-24 text-center">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center p-6">
                لا توجد منتجات أو خدمات مضافة. انقر على "إضافة منتج/خدمة" لإضافة منتج جديد.
              </TableCell>
            </TableRow>
          ) : (
            products.map((product) => {
              const profitMargin = calculateProfitMargin(product.price, product.cost);
              
              return (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.type === 'منتج' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {product.type}
                    </span>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">{product.description || '-'}</TableCell>
                  <TableCell className="text-right">{formatCurrency(product.price)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(product.cost)}</TableCell>
                  <TableCell className="text-right">
                    <span className={`font-medium ${
                      profitMargin > 30 ? 'text-green-600' : 
                      profitMargin > 15 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {profitMargin.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-center space-x-2 space-x-reverse">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(product)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>حذف المنتج/الخدمة</AlertDialogTitle>
                            <AlertDialogDescription>
                              هل أنت متأكد من أنك تريد حذف "{product.name}"؟ لا يمكن التراجع عن هذا الإجراء.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>إلغاء</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => onDelete(product.id)}
                              className="bg-destructive hover:bg-destructive/90"
                            >
                              حذف
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductsTable;
