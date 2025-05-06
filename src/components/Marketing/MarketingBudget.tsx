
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
  onAdCostPercentageChange,
}: MarketingBudgetProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Coins className="h-5 w-5 text-primary" />
          <CardTitle>ميزانية التسويق</CardTitle>
        </div>
        <CardDescription>
          تحديد ميزانية التسويق ونسبة تكاليف الإعلان
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <BudgetInput budget={budget} onBudgetChange={onBudgetChange} />
        <AdCostInput 
          adCostPercentage={adCostPercentage} 
          onAdCostPercentageChange={onAdCostPercentageChange} 
        />
        <BudgetDerivedInfo budget={budget} adCostPercentage={adCostPercentage} />
      </CardContent>
    </Card>
  );
};

export default MarketingBudget;
