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
  return;
};
export default MarketingBudget;