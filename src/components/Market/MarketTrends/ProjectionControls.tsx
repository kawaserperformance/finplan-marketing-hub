
import React from 'react';
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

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
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="optimism-factor">معامل التفاؤل في التوقعات</Label>
          <span className="text-sm font-medium">
            {optimismFactor < 0.3 ? 'متشائم' : optimismFactor < 0.7 ? 'محايد' : 'متفائل'}
          </span>
        </div>
        <Slider
          id="optimism-factor"
          value={[optimismFactor]}
          onValueChange={([value]) => setOptimismFactor(value)}
          max={1}
          step={0.01}
          className="py-2"
        />
        <p className="text-xs text-muted-foreground">
          يؤثر هذا المعامل على كيفية حساب التوقعات المستقبلية للسوق وحصتك فيه.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="advanced-metrics"
            checked={showAdvancedMetrics}
            onCheckedChange={setShowAdvancedMetrics}
          />
          <Label htmlFor="advanced-metrics">عرض المقاييس المتقدمة</Label>
        </div>
        <p className="text-xs text-muted-foreground">
          عرض مقاييس تحليلية متقدمة مثل معدل النمو السنوي المركب (CAGR) ومؤشرات السوق الأخرى.
        </p>
      </div>
    </div>
  );
};

export default ProjectionControls;
