
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface ProjectionControlsProps {
  optimismFactor: number;
  setOptimismFactor: (value: number) => void;
  showAdvancedMetrics: boolean;
  setShowAdvancedMetrics: (show: boolean) => void;
}

const ProjectionControls = ({ 
  optimismFactor, 
  setOptimismFactor,
  showAdvancedMetrics,
  setShowAdvancedMetrics
}: ProjectionControlsProps) => {
  return (
    <div className="border rounded-md p-4 bg-muted/5 space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label>مستوى التفاؤل في التوقعات</Label>
          <span className="text-sm font-medium">
            {optimismFactor < 0.3 ? 'متشائم' : 
             optimismFactor < 0.7 ? 'معتدل' : 'متفائل'}
          </span>
        </div>
        <Slider 
          value={[optimismFactor]} 
          min={0} 
          max={1} 
          step={0.05} 
          onValueChange={(val) => setOptimismFactor(val[0])}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>متشائم</span>
          <span>معتدل</span>
          <span>متفائل</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 space-x-reverse">
        <Switch
          id="advanced-metrics"
          checked={showAdvancedMetrics}
          onCheckedChange={setShowAdvancedMetrics}
        />
        <Label htmlFor="advanced-metrics">عرض المقاييس المتقدمة</Label>
      </div>
    </div>
  );
};

export default ProjectionControls;
