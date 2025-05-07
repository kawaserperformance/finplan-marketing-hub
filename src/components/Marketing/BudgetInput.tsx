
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
        <div className="flex items-center gap-2">
          <Label htmlFor="budget" className="font-medium text-foreground">ميزانية التسويق الشهرية (ريال)</Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent side="top" align="center">
              <p className="w-[200px] text-xs">المبلغ الذي ستخصصه للتسويق شهرياً</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="relative">
          <Input
            id="budget"
            type="number"
            value={budget}
            onChange={(e) => onBudgetChange(parseFloat(e.target.value) || 0)}
            className="pl-8 bg-card border border-input focus:ring-2 focus:ring-primary/20"
          />
          <span className="absolute right-3 top-2.5 text-muted-foreground text-sm">ريال</span>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default BudgetInput;
