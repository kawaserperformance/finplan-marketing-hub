
import React from 'react';
import BudgetInfoItem from './BudgetInfoItem';
import { ExternalLink, Info, TrendingUp, Calendar, DollarSign } from 'lucide-react';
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
        <h3 className="font-semibold flex items-center gap-1.5">
          <Calendar className="h-4 w-4 text-primary" />
          المعلومات المشتقة
        </h3>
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
            icon={<Calendar className="h-3 w-3 text-muted-foreground" />}
          />
          <BudgetInfoItem 
            label="متوسط ميزانية التسويق اليومية:" 
            value={`${dailyBudget.toFixed(2)} ريال`} 
            icon={<Calendar className="h-3 w-3 text-muted-foreground" />}
          />
        </div>
        
        {adCostPercentage > 0 && (
          <div className="pt-2 space-y-2">
            <BudgetInfoItem 
              label="الإيرادات المتوقعة:" 
              value={`${expectedRevenue.toLocaleString()} ريال`}
              tooltip="بناءً على نسبة تكاليف الإعلان من إجمالي الإيرادات"
              highlighted={true}
              icon={<TrendingUp className="h-3 w-3 text-primary" />}
            />
            <BudgetInfoItem 
              label="الربح التقديري:" 
              value={`${estimatedProfit.toLocaleString()} ريال`}
              tooltip="تقدير بناءً على متوسط هامش ربح بنسبة 20% من الإيرادات"
              icon={<DollarSign className="h-3 w-3 text-muted-foreground" />}
            />
            <div className="text-xs text-muted-foreground mt-2 flex items-center gap-1 p-2 rounded bg-background/50">
              <ExternalLink className="h-3 w-3 flex-shrink-0" />
              <span>هذه التقديرات تقريبية فقط ويجب مراجعتها مع البيانات الفعلية للنشاط</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetDerivedInfo;
