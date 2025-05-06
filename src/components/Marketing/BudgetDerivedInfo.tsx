
import React from 'react';
import BudgetInfoItem from './BudgetInfoItem';
import { ExternalLink, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BudgetDerivedInfoProps {
  budget: number;
  adCostPercentage: number;
}

const BudgetDerivedInfo = ({ budget, adCostPercentage }: BudgetDerivedInfoProps) => {
  // حساب القيم المشتقة
  const annualBudget = budget * 12;
  const dailyBudget = budget / 30;
  const expectedRevenue = adCostPercentage > 0 ? (budget * 100) / adCostPercentage : 0;
  
  // الربح المتوقع (تقديري بناءً على متوسط هامش الربح في الصناعة 20%)
  const estimatedProfit = expectedRevenue * 0.2;
  
  return (
    <div className="p-4 border rounded-md bg-muted/20 mt-4 animate-fade-in">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold">المعلومات المشتقة</h3>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="cursor-help">
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p className="w-64 text-xs">تقديرات مبنية على الميزانية التسويقية الشهرية ونسبة تكاليف الإعلان</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      <div className="space-y-2 divide-y divide-border/40">
        <div className="pb-2">
          <BudgetInfoItem 
            label="إجمالي ميزانية التسويق السنوية:" 
            value={`${annualBudget.toLocaleString()} ريال`} 
          />
          <BudgetInfoItem 
            label="متوسط ميزانية التسويق اليومية:" 
            value={`${dailyBudget.toFixed(2)} ريال`} 
          />
        </div>
        
        {adCostPercentage > 0 && (
          <div className="pt-2 space-y-2">
            <BudgetInfoItem 
              label="الإيرادات المتوقعة:" 
              value={`${expectedRevenue.toLocaleString()} ريال`}
              tooltip="بناءً على نسبة تكاليف الإعلان من إجمالي الإيرادات"
              highlighted={true}
            />
            <BudgetInfoItem 
              label="الربح التقديري:" 
              value={`${estimatedProfit.toLocaleString()} ريال`}
              tooltip="تقدير بناءً على متوسط هامش ربح بنسبة 20% من الإيرادات"
            />
            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <ExternalLink className="h-3 w-3" />
              <span>هذه التقديرات تقريبية فقط ويجب مراجعتها مع البيانات الفعلية للنشاط</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetDerivedInfo;
