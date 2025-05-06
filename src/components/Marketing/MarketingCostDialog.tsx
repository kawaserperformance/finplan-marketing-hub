
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { MarketingCost } from "@/components/Marketing/MarketingCostsList";
import { DollarSign, FileText, Folder, Tag } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
  // validation state
  const [touched, setTouched] = useState({
    name: false,
    cost: false
  });
  
  const isValid = costData.name.trim() !== '' && costData.cost > 0;
  
  const handleSubmit = () => {
    setTouched({
      name: true,
      cost: true
    });
    
    if (isValid) {
      isEditing ? onUpdateCost() : onAddCost();
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'اكتساب': return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'تنمية': return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'تحويل': return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] animate-scale-in">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            {isEditing ? 
              <>
                <FileText className="h-5 w-5 text-primary" />
                تعديل تكلفة تسويقية
              </> : 
              <>
                <Tag className="h-5 w-5 text-primary" />
                إضافة تكلفة تسويقية جديدة
              </>
            }
          </DialogTitle>
          <DialogDescription>
            {isEditing ? 'تعديل معلومات التكلفة التسويقية' : 'أدخل تفاصيل التكلفة التسويقية الجديدة'}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className={`flex items-center ${touched.name && !costData.name.trim() ? 'text-destructive' : ''}`}>
              الاسم
              {touched.name && !costData.name.trim() && <span className="text-destructive text-sm mr-2">(مطلوب)</span>}
            </Label>
            <div className="relative">
              <Input
                id="name"
                value={costData.name}
                onChange={(e) => {
                  onCostDataChange({ name: e.target.value });
                  if (!touched.name) setTouched({...touched, name: true});
                }}
                placeholder="اسم التكلفة التسويقية"
                className={`pr-9 ${touched.name && !costData.name.trim() ? 'border-destructive focus:ring-destructive' : ''}`}
              />
              <Tag className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">الفئة</Label>
            <div className="relative">
              <select
                id="category"
                value={costData.category}
                onChange={(e) => onCostDataChange({ category: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 pr-9 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="اكتساب">اكتساب (TOFU)</option>
                <option value="تنمية">تنمية (MOFU)</option>
                <option value="تحويل">تحويل (BOFU)</option>
                <option value="أخرى">أخرى</option>
              </select>
              <Folder className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex flex-wrap gap-2 mt-2">
              <TooltipProvider>
                {['اكتساب', 'تنمية', 'تحويل', 'أخرى'].map((category) => (
                  <Tooltip key={category}>
                    <TooltipTrigger asChild>
                      <div 
                        className={`text-xs px-2 py-1 rounded-full cursor-pointer transition-all ${getCategoryColor(category)} ${costData.category === category ? 'ring-2 ring-primary' : ''}`}
                        onClick={() => onCostDataChange({ category })}
                      >
                        {category}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>{category === 'اكتساب' ? 'مرحلة أعلى القمع التسويقي' : 
                         category === 'تنمية' ? 'مرحلة وسط القمع التسويقي' : 
                         category === 'تحويل' ? 'مرحلة أسفل القمع التسويقي' : 
                         'فئات أخرى'}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cost" className={`flex items-center ${touched.cost && costData.cost <= 0 ? 'text-destructive' : ''}`}>
              التكلفة (ريال)
              {touched.cost && costData.cost <= 0 && <span className="text-destructive text-sm mr-2">(مطلوب)</span>}
            </Label>
            <div className="relative">
              <Input
                id="cost"
                type="number"
                value={costData.cost}
                onChange={(e) => {
                  onCostDataChange({ cost: parseFloat(e.target.value) || 0 });
                  if (!touched.cost) setTouched({...touched, cost: true});
                }}
                className={`pr-9 ${touched.cost && costData.cost <= 0 ? 'border-destructive focus:ring-destructive' : ''}`}
              />
              <DollarSign className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <div className="relative">
              <Input
                id="description"
                value={costData.description || ''}
                onChange={(e) => onCostDataChange({ description: e.target.value })}
                placeholder="وصف التكلفة التسويقية"
                className="pr-9"
              />
              <FileText className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="transition-colors">
            إلغاء
          </Button>
          <Button 
            onClick={handleSubmit} 
            className={`bg-primary text-white transition-colors ${!isValid ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/90'}`}
            disabled={!isValid}
          >
            {isEditing ? 'تحديث' : 'إضافة'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MarketingCostDialog;
