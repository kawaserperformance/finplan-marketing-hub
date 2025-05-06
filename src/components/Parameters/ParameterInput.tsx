
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HelpCircle, AlertCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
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
    <div className="space-y-2">
      <div className="flex items-center">
        <Label htmlFor={id} className="ml-1">{label}</Label>
        <Tooltip>
          <TooltipTrigger asChild>
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </TooltipTrigger>
          <TooltipContent>
            <p className="w-[200px]">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </div>
      <Input
        id={id}
        type="number"
        value={value}
        onChange={(e) => onChange(id as keyof BusinessParametersFormData, parseFloat(e.target.value) || 0)}
        className={error ? "border-red-500" : ""}
      />
      {error && (
        <div className="flex items-center mt-1 text-red-500 text-sm">
          <AlertCircle className="h-4 w-4 mr-1" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default ParameterInput;
