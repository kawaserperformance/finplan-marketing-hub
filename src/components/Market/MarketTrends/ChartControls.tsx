
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Maximize2, Minimize2, LineChart, BarChart, Settings } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface ChartControlsProps {
  zoomed: boolean;
  setZoomed: (zoomed: boolean) => void;
  showProjections: boolean;
  setShowProjections: (show: boolean) => void;
  chartType?: 'line' | 'bar' | 'area';
  setChartType?: (type: 'line' | 'bar' | 'area') => void;
}

const ChartControls = ({ 
  zoomed, 
  setZoomed, 
  showProjections, 
  setShowProjections,
  chartType = 'area',
  setChartType
}: ChartControlsProps) => {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold">اتجاهات وتوقعات السوق</h3>
      
      <div className="flex items-center space-x-2 space-x-reverse">
        {setChartType && (
          <ToggleGroup type="single" value={chartType} onValueChange={(val) => val && setChartType(val as any)}>
            <ToggleGroupItem value="line" aria-label="خط">
              <LineChart className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="bar" aria-label="أعمدة">
              <BarChart className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        )}
        
        <Button
          variant="outline"
          size="sm"
          className="gap-1"
          onClick={() => setShowProjections(!showProjections)}
        >
          <Settings className="h-4 w-4 ml-1" />
          {showProjections ? 'إخفاء التوقعات' : 'عرض التوقعات'}
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setZoomed(!zoomed)}
        >
          {zoomed ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
};

export default ChartControls;
