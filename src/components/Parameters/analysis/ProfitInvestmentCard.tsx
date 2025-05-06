
import React from 'react';

interface ProfitInvestmentCardProps {
  monthlyProfit: number;
  investmentReturn: number;
}

export const ProfitInvestmentCard = ({ monthlyProfit, investmentReturn }: ProfitInvestmentCardProps) => {
  return (
    <>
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
    </>
  );
};
