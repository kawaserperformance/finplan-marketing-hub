
import React from 'react';
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { HelpCircle, Percent } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AdCostInputProps {
  adCostPercentage: number;
  onAdCostPercentageChange: (percentage: number) => void;
}

const AdCostInput = ({ adCostPercentage, onAdCostPercentageChange }: AdCostInputProps) => {
  return (
    <TooltipProvider>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label htmlFor="adCostPercentage" className="font-medium text-foreground">نسبة تكاليف الإعلان</Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent side="top" align="center">
              <p className="w-[200px] text-xs">النسبة المئوية من إيرادات المبيعات التي ستخصصها للإعلان</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="relative">
          <Input
            id="adCostPercentage"
            type="number"
            min="0"
            max="100"
            value={adCostPercentage}
            onChange={(e) => {
              const value = parseFloat(e.target.value);
              onAdCostPercentageChange(
                value > 100 ? 100 : value < 0 ? 0 : value || 0
              );
            }}
            className="pl-8 bg-card border border-input focus:ring-2 focus:ring-primary/20"
          />
          <Percent className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <span className="absolute right-3 top-2.5 text-muted-foreground text-sm">%</span>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default AdCostInput;
