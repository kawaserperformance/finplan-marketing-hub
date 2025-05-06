
import React from 'react';
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BudgetInputProps {
  budget: number;
  onBudgetChange: (budget: number) => void;
}

const BudgetInput = ({ budget, onBudgetChange }: BudgetInputProps) => {
  return (
    <TooltipProvider>
      <div className="space-y-2">
        <div className="flex items-center">
          <Label htmlFor="budget" className="ml-1">ميزانية التسويق الشهرية (ريال)</Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="h-4 w-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="w-[200px]">المبلغ الذي ستخصصه للتسويق شهرياً</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <Input
          id="budget"
          type="number"
          value={budget}
          onChange={(e) => onBudgetChange(parseFloat(e.target.value) || 0)}
        />
      </div>
    </TooltipProvider>
  );
};

export default BudgetInput;
