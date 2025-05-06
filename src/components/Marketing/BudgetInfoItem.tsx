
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
  icon?: React.ReactNode;
}

const BudgetInfoItem = ({ label, value, tooltip, highlighted = false, icon }: BudgetInfoItemProps) => {
  return (
    <div className={`flex justify-between text-sm ${highlighted ? 'font-medium' : ''} group hover:bg-muted/30 p-1.5 rounded transition-colors`}>
      <div className="flex items-center gap-1.5">
        {icon && <span className="group-hover:text-primary transition-colors">{icon}</span>}
        <span className={`text-muted-foreground ${highlighted ? 'group-hover:text-foreground' : ''} transition-colors`}>{label}</span>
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
      <span className={`transition-all ${highlighted ? 'text-primary font-bold' : 'font-medium group-hover:scale-105'}`}>
        {value}
      </span>
    </div>
  );
};

export default BudgetInfoItem;
