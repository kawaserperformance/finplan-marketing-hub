
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HelpCircle, AlertCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ParameterInputProps, BusinessParametersFormData } from "./types";

const ParameterInput: React.FC<ParameterInputProps> = ({ 
  id, 
  label, 
  tooltip, 
  value, 
  error, 
  onChange 
}) => {
  return (
    <div className="space-y-2 group">
      <div className="flex flex-wrap items-center gap-1">
        <Label htmlFor={id} className="text-foreground/80 group-hover:text-foreground transition-colors">
          {label}
        </Label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-primary/70 transition-colors cursor-help shrink-0" />
            </TooltipTrigger>
            <TooltipContent align="start" className="bg-card border-primary/20 shadow-md max-w-[250px] break-words">
              <p className="text-sm">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Input
        id={id}
        type="number"
        value={value}
        onChange={(e) => onChange(id as keyof BusinessParametersFormData, parseFloat(e.target.value) || 0)}
        className={`transition-all w-full ${error ? "border-red-500 bg-red-50/50 dark:bg-red-900/10" : "hover:border-primary/50 focus-visible:border-primary focus:border-primary"}`}
      />
      {error && (
        <div className="flex items-start mt-1 text-red-500 text-sm animate-fade-in">
          <AlertCircle className="h-4 w-4 mr-1 shrink-0 translate-y-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default ParameterInput;
