
import React from "react";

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
        <div className="p-4 border rounded-md bg-muted/20 space-y-2">
          <div className="flex justify-between">
            <h3 className="font-semibold">سعر البيع المقترح للوحدة:</h3>
            <span className="font-bold text-primary">{sellingPrice.toFixed(2)} ريال</span>
          </div>
          <p className="text-sm text-muted-foreground">
            بناءً على تكلفة الوحدة المباشرة ونسبة هامش الربح المستهدفة
          </p>
        </div>
        
        <div className="p-4 border rounded-md bg-muted/20 space-y-2">
          <div className="flex justify-between">
            <h3 className="font-semibold">نقطة التعادل الشهرية:</h3>
            <span className="font-bold text-primary">{Math.ceil(breakEvenPoint)} وحدة</span>
          </div>
          <p className="text-sm text-muted-foreground">
            عدد الوحدات التي يجب بيعها شهرياً للوصول لنقطة التعادل
          </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-md bg-muted/20 space-y-2">
          <div className="flex justify-between">
            <h3 className="font-semibold">الربح الشهري المتوقع:</h3>
            <span className={`font-bold ${monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {monthlyProfit.toFixed(2)} ريال
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            بناءً على الوحدات الشهرية وسعر البيع والتكاليف
          </p>
        </div>
        
        <div className="p-4 border rounded-md bg-muted/20 space-y-2">
          <div className="flex justify-between">
            <h3 className="font-semibold">فترة استرداد الاستثمار:</h3>
            <span className="font-bold text-primary">
              {investmentReturn > 0 
                ? `${investmentReturn.toFixed(2)} سنة` 
                : 'غير محدد'}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            الوقت اللازم لاسترداد الاستثمار الأولي من الأرباح
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCards;
