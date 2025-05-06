
import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from 'lucide-react';

interface BudgetInfoItemProps {
  label: string;
  value: string;
  tooltip?: string;
  highlighted?: boolean;
}

const BudgetInfoItem = ({ label, value, tooltip, highlighted = false }: BudgetInfoItemProps) => {
  return (
    <div className={`flex justify-between text-sm ${highlighted ? 'font-medium' : ''}`}>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">{label}</span>
        {tooltip && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="cursor-help">
                  <HelpCircle className="h-3 w-3 text-muted-foreground" />
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <p className="w-48 text-xs">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <span className={highlighted ? 'text-primary font-bold' : 'font-medium'}>
        {value}
      </span>
    </div>
  );
};

export default BudgetInfoItem;
