
import React, { useMemo } from 'react';
import BudgetInfoItem from './BudgetInfoItem';
import { ExternalLink, Info, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BudgetDerivedInfoProps {
  budget: number;
  adCostPercentage?: number;
  expectedRevenue?: number;
}

const BudgetDerivedInfo = ({
  budget,
  adCostPercentage,
  expectedRevenue
}: BudgetDerivedInfoProps) => {
  // استخدام useMemo لحساب القيم المشتقة لتجنب إعادة الحساب عند إعادة الرندر
  const { annualBudget, dailyBudget, calculatedExpectedRevenue, estimatedProfit } = useMemo(() => {
    // حساب القيم المشتقة
    const annualBudget = budget * 12;
    const dailyBudget = budget / 30;
    
    // Use provided expectedRevenue or calculate it
    const calculatedExpectedRevenue = expectedRevenue !== undefined ? 
      expectedRevenue : 
      (adCostPercentage && adCostPercentage > 0) ? budget * 100 / adCostPercentage : 0;

    // الربح المتوقع (تقديري بناءً على متوسط هامش الربح في الصناعة 20%)
    const estimatedProfit = calculatedExpectedRevenue * 0.2;
    
    return {
      annualBudget,
      dailyBudget,
      calculatedExpectedRevenue,
      estimatedProfit
    };
  }, [budget, adCostPercentage, expectedRevenue]);
  
  return (
    <Card className="shadow-sm hover:shadow-md transition-all border-border animate-fade-in">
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
          
          {calculatedExpectedRevenue > 0 && (
            <div className="pt-3 space-y-3">
              <BudgetInfoItem 
                label="الإيرادات المتوقعة:" 
                value={`${calculatedExpectedRevenue.toLocaleString()} ريال`} 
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
