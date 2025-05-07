
import React, { useState, useEffect } from 'react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductService, NewProduct } from "../types";
import { calculateProfitMargin } from "../utils";

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingProduct: ProductService | null;
  onSave: (product: NewProduct) => void;
}

const emptyProduct: NewProduct = {
  name: '',
  description: '',
  type: 'منتج',
  price: 0,
  cost: 0
};

const ProductFormDialog: React.FC<ProductFormDialogProps> = ({
  open,
  onOpenChange,
  editingProduct,
  onSave
}) => {
  const [formData, setFormData] = useState<NewProduct>(emptyProduct);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        description: editingProduct.description || '',
        type: editingProduct.type || 'منتج',
        price: editingProduct.price,
        cost: editingProduct.cost,
      });
    } else {
      setFormData(emptyProduct);
    }
  }, [editingProduct, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: id === 'price' || id === 'cost' 
        ? parseFloat(value) || 0 
        : value
    });
  };

  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] animate-scale-in">
        <DialogHeader>
          <DialogTitle>{editingProduct ? 'تحرير المنتج/الخدمة' : 'إضافة منتج/خدمة جديد'}</DialogTitle>
          <DialogDescription>
            {editingProduct ? 'تحرير معلومات المنتج/الخدمة' : 'أدخل معلومات المنتج/الخدمة الجديد'}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">الاسم</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="اسم المنتج/الخدمة"
              className="input-standard"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Input
              id="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="وصف المنتج/الخدمة"
              className="input-standard"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">النوع</Label>
            <select
              id="type"
              value={formData.type}
              onChange={handleChange}
              className="input-standard"
            >
              <option value="منتج">منتج</option>
              <option value="خدمة">خدمة</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">السعر (ريال)</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                className="input-standard"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost">التكلفة (ريال)</Label>
              <Input
                id="cost"
                type="number"
                value={formData.cost}
                onChange={handleChange}
                className="input-standard"
              />
            </div>
          </div>
          {formData.price > 0 && (
            <div className="py-3 px-4 bg-muted/20 rounded-lg border border-border animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">هامش الربح:</span>
                <span className={`font-bold ${
                  calculateProfitMargin(formData.price, formData.cost) > 30 
                    ? 'text-green-600' 
                    : calculateProfitMargin(formData.price, formData.cost) > 15
                      ? 'text-amber-600'
                      : 'text-red-600'
                }`}>
                  {calculateProfitMargin(formData.price, formData.cost).toFixed(2)}%
                </span>
              </div>
              <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full ${
                    calculateProfitMargin(formData.price, formData.cost) > 30 
                      ? 'bg-green-600' 
                      : calculateProfitMargin(formData.price, formData.cost) > 15
                        ? 'bg-amber-600'
                        : 'bg-red-600'
                  }`}
                  style={{ width: `${Math.min(calculateProfitMargin(formData.price, formData.cost), 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
        <DialogFooter className="flex justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>إلغاء</Button>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90 text-white btn-primary">
            {editingProduct ? 'تحديث' : 'إضافة'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductFormDialog;
