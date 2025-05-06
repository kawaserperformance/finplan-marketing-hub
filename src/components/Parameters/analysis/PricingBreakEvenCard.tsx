
import React from 'react';

interface PricingBreakEvenCardProps {
  sellingPrice: number;
  breakEvenPoint: number;
}

export const PricingBreakEvenCard = ({ sellingPrice, breakEvenPoint }: PricingBreakEvenCardProps) => {
  return (
    <>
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
    </>
  );
};
