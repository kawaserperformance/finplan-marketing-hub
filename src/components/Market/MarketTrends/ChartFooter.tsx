
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, RefreshCcw } from "lucide-react";
import { MarketTrendData } from './types';
import { Badge } from "@/components/ui/badge";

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
  const lastYear = baseData.length > 0 ? baseData[baseData.length - 1].name : '';
  
  return (
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 px-2 text-xs gap-1"
          onClick={() => setShowAnimation(!showAnimation)}
        >
          {showAnimation ? (
            <>
              <EyeOff className="h-3 w-3" />
              إيقاف الحركة
            </>
          ) : (
            <>
              <Eye className="h-3 w-3" />
              تفعيل الحركة
            </>
          )}
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 px-2 text-xs gap-1"
          onClick={() => window.location.reload()}
        >
          <RefreshCcw className="h-3 w-3" />
          تحديث البيانات
        </Button>
      </div>
      
      <div className="flex items-center gap-2">
        {showProjections && (
          <Badge variant="outline" className="bg-yellow-50">
            يتضمن توقعات مستقبلية بعد عام {lastYear}
          </Badge>
        )}
        <span>آخر تحديث: {new Date().toLocaleDateString('ar-SA')}</span>
      </div>
    </div>
  );
};

export default ChartFooter;
