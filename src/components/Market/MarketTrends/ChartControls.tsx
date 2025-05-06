
import React from 'react';
import { LineChartIcon, ZoomIn, ZoomOut, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardTitle, CardDescription } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ChartControlsProps {
  zoomed: boolean;
  setZoomed: (zoomed: boolean) => void;
  showProjections: boolean;
  setShowProjections: (show: boolean) => void;
}

const ChartControls = ({
  zoomed,
  setZoomed,
  showProjections,
  setShowProjections
}: ChartControlsProps) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2 space-x-reverse">
        <LineChartIcon className="h-5 w-5 text-primary" />
        <CardTitle>تحليل اتجاهات السوق</CardTitle>
      </div>
      <div className="flex items-center space-x-2 space-x-reverse">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setZoomed(!zoomed)}
                className="h-8 w-8"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{zoomed ? 'تصغير المخطط' : 'تكبير المخطط'}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setShowProjections(!showProjections)}
                className={`h-8 w-8 ${showProjections ? 'bg-primary/10' : ''}`}
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{showProjections ? 'إخفاء التوقعات المستقبلية' : 'إظهار التوقعات المستقبلية'}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default ChartControls;
