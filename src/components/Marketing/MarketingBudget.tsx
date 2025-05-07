
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins } from "lucide-react";
import BudgetInput from "./BudgetInput";
import AdCostInput from "./AdCostInput";
import BudgetDerivedInfo from "./BudgetDerivedInfo";

interface MarketingBudgetProps {
  budget: number;
  adCostPercentage: number;
  onBudgetChange: (budget: number) => void;
  onAdCostPercentageChange: (percentage: number) => void;
}

const MarketingBudget = ({
  budget,
  adCostPercentage,
  onBudgetChange,
  onAdCostPercentageChange
}: MarketingBudgetProps) => {
  // حساب الإيرادات المتوقعة
  const expectedRevenue = adCostPercentage > 0 
    ? (budget * 100) / adCostPercentage 
    : 0;

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Coins className="h-5 w-5 text-primary" />
          <CardTitle>ميزانية التسويق</CardTitle>
        </div>
        <CardDescription>
          إعداد ميزانية التسويق ونسبة تكلفة الإعلان من الإيرادات
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {/* مدخلات الميزانية */}
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
          <BudgetInput 
            budget={budget} 
            onBudgetChange={onBudgetChange} 
          />
          <AdCostInput 
            adCostPercentage={adCostPercentage} 
            onAdCostPercentageChange={onAdCostPercentageChange} 
          />
        </div>
        
        {/* معلومات مشتقة من الميزانية */}
        <BudgetDerivedInfo 
          budget={budget} 
          adCostPercentage={adCostPercentage}
          expectedRevenue={expectedRevenue} 
        />
      </CardContent>
    </Card>
  );
};

export default MarketingBudget;
