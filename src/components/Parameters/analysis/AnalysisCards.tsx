
import React from "react";
import { Card } from "@/components/ui/card";

interface AnalysisCardsProps {
  sellingPrice: number;
  breakEvenPoint: number;
  monthlyProfit: number;
  investmentReturn: number;
}

export const AnalysisCards: React.FC<AnalysisCardsProps> = ({
  sellingPrice,
  breakEvenPoint,
  monthlyProfit,
  investmentReturn
}) => {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-4 bg-muted/20 hover:bg-muted/30 transition-colors hover:shadow-sm">
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm">سعر البيع المقترح للوحدة</h3>
            <span className="font-bold text-lg text-primary mt-2">{sellingPrice.toFixed(2)} ريال</span>
            <p className="text-xs text-muted-foreground mt-1">
              بناءً على تكلفة الوحدة المباشرة ونسبة هامش الربح المستهدفة
            </p>
          </div>
        </Card>
        
        <Card className="p-4 bg-muted/20 hover:bg-muted/30 transition-colors hover:shadow-sm">
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm">نقطة التعادل الشهرية</h3>
            <span className="font-bold text-lg text-primary mt-2">{Math.ceil(breakEvenPoint)} وحدة</span>
            <p className="text-xs text-muted-foreground mt-1">
              عدد الوحدات التي يجب بيعها شهرياً للوصول لنقطة التعادل
            </p>
          </div>
        </Card>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-4 bg-muted/20 hover:bg-muted/30 transition-colors hover:shadow-sm">
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm">الربح الشهري المتوقع</h3>
            <span className={`font-bold text-lg mt-2 ${monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {monthlyProfit.toFixed(2)} ريال
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              بناءً على الوحدات الشهرية وسعر البيع والتكاليف
            </p>
          </div>
        </Card>
        
        <Card className="p-4 bg-muted/20 hover:bg-muted/30 transition-colors hover:shadow-sm">
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm">فترة استرداد الاستثمار</h3>
            <span className="font-bold text-lg text-primary mt-2">
              {investmentReturn > 0 
                ? `${investmentReturn.toFixed(2)} سنة` 
                : 'غير محدد'}
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              الوقت اللازم لاسترداد الاستثمار الأولي من الأرباح
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalysisCards;
