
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
        <div className="flex items-center">
          <Label htmlFor="adCostPercentage" className="ml-1">نسبة تكاليف الإعلان (%)</Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="h-4 w-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="w-[200px]">النسبة المئوية من إيرادات المبيعات التي ستخصصها للإعلان</p>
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
            className="pl-8"
          />
          <Percent className="absolute left-2 top-2 h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </TooltipProvider>
  );
};

export default AdCostInput;
