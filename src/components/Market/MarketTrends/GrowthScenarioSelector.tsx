
import React from 'react';
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GrowthScenario } from './types';

interface GrowthScenarioSelectorProps {
  growthScenario: GrowthScenario;
  onGrowthScenarioChange: (value: GrowthScenario) => void;
  showProjections: boolean;
}

const GrowthScenarioSelector = ({ 
  growthScenario, 
  onGrowthScenarioChange,
  showProjections 
}: GrowthScenarioSelectorProps) => {
  if (!showProjections) return null;

  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="scenario-selector" className="text-sm">سيناريو النمو:</Label>
      <Select value={growthScenario} onValueChange={(value) => onGrowthScenarioChange(value as GrowthScenario)}>
        <SelectTrigger className="h-8 w-40">
          <SelectValue placeholder="اختر سيناريو النمو" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="normal">معتدل</SelectItem>
          <SelectItem value="optimistic">متفائل</SelectItem>
          <SelectItem value="pessimistic">متشائم</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default GrowthScenarioSelector;
