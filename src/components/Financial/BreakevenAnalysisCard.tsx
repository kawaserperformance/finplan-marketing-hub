
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, TrendingUp } from 'lucide-react';
import { Product } from './types';

interface BreakevenAnalysisCardProps {
  breakEvenPoint: string;
  products: Product[];
  calculateExpectedAnnualProfit: () => number;
  initialInvestment: number;
  calculatePaybackPeriod: () => number;
  formatCurrency: (value: number) => string;
}

const BreakevenAnalysisCard: React.FC<BreakevenAnalysisCardProps> = ({
  breakEvenPoint,
  products,
  calculateExpectedAnnualProfit,
  initialInvestment,
  calculatePaybackPeriod,
  formatCurrency
}) => {
  const annualProfit = calculateExpectedAnnualProfit();
  const paybackPeriod = calculatePaybackPeriod();
  
  // Ensure products is an array
  const validProducts = Array.isArray(products) ? products : [];
  
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl flex items-center">
          <TrendingUp className="mr-2 h-5 w-5" /> تحليل نقطة التعادل
        </CardTitle>
        <CardDescription>
          تحليل نقطة التعادل وفترة استرداد رأس المال
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-1">نقطة التعادل</h4>
            <p className="text-muted-foreground text-sm">
              {breakEvenPoint || 'لم يتم حساب نقطة التعادل بعد'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-1">الربح السنوي المتوقع</h4>
              <p className="text-lg font-bold">
                {formatCurrency(annualProfit)}
              </p>
            </div>
            
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-1 flex items-center">
                <Clock className="mr-1 h-4 w-4" /> فترة استرداد رأس المال
              </h4>
              <p className="text-lg font-bold">
                {paybackPeriod.toFixed(1)} شهر
              </p>
            </div>
          </div>
          
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold mb-1">الاستثمار الأولي</h4>
            <p className="text-lg font-bold">
              {formatCurrency(initialInvestment)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              معدل العائد على الاستثمار: {initialInvestment > 0 && annualProfit > 0 
                ? `${((annualProfit / initialInvestment) * 100).toFixed(1)}%` 
                : 'غير محدد'}
            </p>
          </div>
          
          {validProducts.length === 0 && (
            <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg mt-4">
              <p className="text-yellow-800 text-sm">
                أضف منتجات أو خدمات للحصول على تحليل أدق لنقطة التعادل
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BreakevenAnalysisCard;
