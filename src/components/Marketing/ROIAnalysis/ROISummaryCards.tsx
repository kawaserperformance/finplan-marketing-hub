
import React from 'react';

interface ROISummaryCardsProps {
  monthlyBudget: number;
  expectedMonthlyRevenue: number;
  estimatedMonthlyProfit: number;
  monthlyROI: number;
  annualSummary: {
    totalBudget: number;
    totalRevenue: number;
    totalProfit: number;
    annualROI: number;
  };
}

const ROISummaryCards = ({
  monthlyBudget,
  expectedMonthlyRevenue,
  estimatedMonthlyProfit,
  monthlyROI,
  annualSummary
}: ROISummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="p-4 border rounded-lg bg-muted/20">
        <p className="text-sm text-muted-foreground">الميزانية الشهرية</p>
        <h3 className="text-2xl font-bold">{monthlyBudget.toLocaleString()} ريال</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {annualSummary.totalBudget.toLocaleString()} ريال سنويًا
        </p>
      </div>
      
      <div className="p-4 border rounded-lg bg-muted/20">
        <p className="text-sm text-muted-foreground">الإيرادات المتوقعة شهريًا</p>
        <h3 className="text-2xl font-bold">{expectedMonthlyRevenue.toLocaleString()} ريال</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {annualSummary.totalRevenue.toLocaleString()} ريال سنويًا
        </p>
      </div>
      
      <div className="p-4 border rounded-lg bg-muted/20">
        <p className="text-sm text-muted-foreground">الربح المتوقع شهريًا</p>
        <h3 className="text-2xl font-bold">{estimatedMonthlyProfit.toLocaleString()} ريال</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {annualSummary.totalProfit.toLocaleString()} ريال سنويًا
        </p>
      </div>
      
      <div className="p-4 border rounded-lg bg-muted/20">
        <p className="text-sm text-muted-foreground">العائد على الاستثمار شهريًا</p>
        <h3 className="text-2xl font-bold">
          <span className={monthlyROI > 100 ? 'text-green-600' : monthlyROI > 50 ? 'text-yellow-600' : 'text-red-600'}>
            {monthlyROI.toFixed(1)}%
          </span>
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          {annualSummary.annualROI.toFixed(1)}% سنويًا
        </p>
      </div>
    </div>
  );
};

export default ROISummaryCards;
