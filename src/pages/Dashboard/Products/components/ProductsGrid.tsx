
import React from 'react';
import { ProductService } from '../types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2 } from 'lucide-react';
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
import { calculateProfitMargin } from '../types';

interface ProductsGridProps {
  products: ProductService[];
  formatCurrency: (amount: number) => string;
  onEdit: (product: ProductService) => void;
  onDelete: (id: string) => Promise<boolean>;
}

const ProductsGrid: React.FC<ProductsGridProps> = ({
  products,
  formatCurrency,
  onEdit,
  onDelete
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {products.length === 0 ? (
        <div className="col-span-full p-8 text-center border rounded-lg bg-muted/10">
          <p className="text-muted-foreground">
            لا توجد منتجات أو خدمات مضافة. انقر على "إضافة منتج/خدمة" لإضافة منتج جديد.
          </p>
        </div>
      ) : (
        products.map((product) => {
          const profitMargin = calculateProfitMargin(product.price, product.cost);
          
          return (
            <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-lg">{product.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.type === 'منتج' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {product.type}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {product.description || 'لا يوجد وصف'}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div className="bg-muted/20 p-2 rounded">
                      <div className="text-xs text-muted-foreground">السعر</div>
                      <div className="font-medium">{formatCurrency(product.price)}</div>
                    </div>
                    <div className="bg-muted/20 p-2 rounded">
                      <div className="text-xs text-muted-foreground">التكلفة</div>
                      <div className="font-medium">{formatCurrency(product.cost)}</div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span>هامش الربح:</span>
                      <span className={`font-medium ${
                        profitMargin > 30 ? 'text-green-600' : 
                        profitMargin > 15 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {profitMargin.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted/50 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          profitMargin > 30 ? 'bg-green-600' : 
                          profitMargin > 15 ? 'bg-amber-600' : 'bg-red-600'
                        }`}
                        style={{ width: `${Math.min(profitMargin, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between p-3 bg-muted/10 border-t">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(product)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Edit2 className="h-4 w-4 ml-1" />
                  تعديل
                </Button>
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4 ml-1" />
                      حذف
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
              </CardFooter>
            </Card>
          );
        })
      )}
    </div>
  );
};

export default ProductsGrid;
