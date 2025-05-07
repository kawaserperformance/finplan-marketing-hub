
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GrowthScenario } from './types';

interface GrowthScenarioSelectorProps {
  growthScenario: GrowthScenario;
  onGrowthScenarioChange: (scenario: GrowthScenario) => void;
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
      <span className="text-sm text-muted-foreground">سيناريو النمو:</span>
      <Select value={growthScenario} onValueChange={(val) => onGrowthScenarioChange(val as GrowthScenario)}>
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="اختر سيناريو" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pessimistic">متشائم</SelectItem>
          <SelectItem value="normal">معتدل</SelectItem>
          <SelectItem value="optimistic">متفائل</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default GrowthScenarioSelector;
