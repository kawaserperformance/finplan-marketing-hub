
import React from 'react';
import BudgetInfoItem from './BudgetInfoItem';
import { ExternalLink, Info, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
    <Card className="shadow-sm hover:shadow-md transition-all border-border animate-fade-in">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          المعلومات المشتقة
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="cursor-help">
                  <Info className="h-4 w-4 text-muted-foreground" />
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="w-64 text-xs">تقديرات مبنية على الميزانية التسويقية الشهرية ونسبة تكاليف الإعلان</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3 divide-y divide-border/40">
          <div className="pb-3">
            <BudgetInfoItem 
              label="إجمالي ميزانية التسويق السنوية:" 
              value={`${annualBudget.toLocaleString()} ريال`} 
              icon={<Calendar className="h-3.5 w-3.5 text-primary" />}
            />
            <BudgetInfoItem 
              label="متوسط ميزانية التسويق اليومية:" 
              value={`${dailyBudget.toFixed(2)} ريال`} 
              icon={<Calendar className="h-3.5 w-3.5 text-primary" />}
            />
          </div>
          
          {adCostPercentage > 0 && (
            <div className="pt-3 space-y-3">
              <BudgetInfoItem 
                label="الإيرادات المتوقعة:" 
                value={`${expectedRevenue.toLocaleString()} ريال`}
                tooltip="بناءً على نسبة تكاليف الإعلان من إجمالي الإيرادات"
                highlighted={true}
                icon={<TrendingUp className="h-3.5 w-3.5 text-primary" />}
              />
              <BudgetInfoItem 
                label="الربح التقديري:" 
                value={`${estimatedProfit.toLocaleString()} ريال`}
                tooltip="تقدير بناءً على متوسط هامش ربح بنسبة 20% من الإيرادات"
                icon={<DollarSign className="h-3.5 w-3.5 text-primary" />}
              />
              <div className="flex items-center gap-2 mt-3 p-2 rounded bg-muted/30 text-sm text-muted-foreground">
                <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
                <span>هذه التقديرات تقريبية فقط ويجب مراجعتها مع البيانات الفعلية للنشاط</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BudgetDerivedInfo;
