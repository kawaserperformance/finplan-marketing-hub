
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface MarketingCost {
  name: string;
  category: string;
  description: string;
  cost: number;
}

interface MarketingCostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddCost: () => void;
  onUpdateCost: () => void;
  costData: MarketingCost;
  onCostDataChange: (data: Partial<MarketingCost>) => void;
  isEditing: boolean;
}

const MarketingCostDialog = ({
  open,
  onOpenChange,
  onAddCost,
  onUpdateCost,
  costData,
  onCostDataChange,
  isEditing
}: MarketingCostDialogProps) => {
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'تعديل تكلفة تسويقية' : 'إضافة تكلفة تسويقية جديدة'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'تعديل معلومات التكلفة التسويقية' : 'أدخل تفاصيل التكلفة التسويقية الجديدة'}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">الاسم</Label>
            <Input
              id="name"
              value={costData.name}
              onChange={(e) => onCostDataChange({ name: e.target.value })}
              placeholder="اسم التكلفة التسويقية"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">الفئة</Label>
            <select
              id="category"
              value={costData.category}
              onChange={(e) => onCostDataChange({ category: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="اكتساب">اكتساب (TOFU)</option>
              <option value="تنمية">تنمية (MOFU)</option>
              <option value="تحويل">تحويل (BOFU)</option>
              <option value="أخرى">أخرى</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="cost">التكلفة (ريال)</Label>
            <Input
              id="cost"
              type="number"
              value={costData.cost}
              onChange={(e) => onCostDataChange({ cost: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Input
              id="description"
              value={costData.description}
              onChange={(e) => onCostDataChange({ description: e.target.value })}
              placeholder="وصف التكلفة التسويقية"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>إلغاء</Button>
          <Button onClick={isEditing ? onUpdateCost : onAddCost} className="bg-primary text-white">
            {isEditing ? 'تحديث' : 'إضافة'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MarketingCostDialog;
