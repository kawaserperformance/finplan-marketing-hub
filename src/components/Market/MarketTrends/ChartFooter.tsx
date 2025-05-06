
import React from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { MarketTrendData } from './types';

interface ChartFooterProps {
  showAnimation: boolean;
  setShowAnimation: (show: boolean) => void;
  showProjections: boolean;
  baseData: MarketTrendData[];
}

const ChartFooter = ({ 
  showAnimation, 
  setShowAnimation, 
  showProjections,
  baseData 
}: ChartFooterProps) => {
  return (
    <div className="flex justify-between items-center border-t pt-3">
      <div className="flex items-center space-x-2 space-x-reverse">
        <Switch 
          id="animation-toggle" 
          checked={showAnimation} 
          onCheckedChange={setShowAnimation} 
        />
        <Label htmlFor="animation-toggle" className="text-sm">تفعيل الرسوم المتحركة</Label>
      </div>
      <div className="text-xs text-muted-foreground">
        {showProjections ? `تعرض بيانات متوقعة حتى ${parseInt(baseData[baseData.length - 1].name) + 3}` : `تعرض بيانات فعلية حتى ${baseData[baseData.length - 1].name}`}
      </div>
    </div>
  );
};

export default ChartFooter;
