
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, TrendingUp, Info } from "lucide-react";
import { useIsMobile } from '@/hooks/use-mobile';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

interface BreakevenAnalysisCardProps {
  breakEvenPoint: string;
  products: any[];
  calculateExpectedAnnualProfit: () => number;
  initialInvestment: number;
}

const BreakevenAnalysisCard = ({ 
  breakEvenPoint, 
  products, 
  calculateExpectedAnnualProfit, 
  initialInvestment 
}: BreakevenAnalysisCardProps) => {
  const annualProfit = calculateExpectedAnnualProfit();
  const isMobile = useIsMobile();
  const { format } = useCurrencyFormat();
  
  return (
    <Card className="md:col-span-7 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className={isMobile ? "px-3 py-4" : undefined}>
        <div className="flex items-center space-x-2 space-x-reverse">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle className={isMobile ? "text-base" : undefined}>نقطة التعادل والأرباح</CardTitle>
        </div>
        <CardDescription className={`${isMobile ? 'text-sm' : 'text-base'}`}>
          تحليل نقطة التعادل والأرباح المتوقعة
        </CardDescription>
      </CardHeader>
      <CardContent className={isMobile ? "px-3 py-4" : undefined}>
        <div className="space-y-4">
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center border-2 border-dashed border-muted rounded-lg p-4">
              <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
              <p className="text-muted-foreground mb-4">لم يتم تعريف منتجات أو خدمات بعد</p>
              <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                <a href="/dashboard/products" className="flex items-center">
                  إضافة منتجات <ArrowRight className="h-4 w-4 mr-2" />
                </a>
              </Button>
            </div>
          ) : (
            <>
              <div className="p-3 md:p-4 border rounded-md bg-muted/20 shadow-sm">
                <h3 className="font-semibold mb-2">نقطة التعادل</h3>
                <p className="text-sm">
                  {breakEvenPoint || "ستُحسب نقطة التعادل تلقائيًا عند حفظ البيانات"}
                </p>
              </div>
              
              <div className="space-y-2">
                <Separator />
                <div className="flex justify-between pt-2 flex-wrap gap-1 text-sm md:text-base">
                  <span>عدد المنتجات/الخدمات:</span>
                  <span className="font-medium">{products.length}</span>
                </div>
                <div className="flex justify-between flex-wrap gap-1 text-sm md:text-base">
                  <span>متوسط سعر البيع:</span>
                  <span className="font-medium">
                    {products.length > 0 
                      ? format(products.reduce((acc, curr) => acc + curr.price, 0) / products.length)
                      : format(0)}
                  </span>
                </div>
                <div className="flex justify-between flex-wrap gap-1 text-sm md:text-base">
                  <span>متوسط التكلفة المباشرة:</span>
                  <span className="font-medium">
                    {products.length > 0 
                      ? format(products.reduce((acc, curr) => acc + curr.cost, 0) / products.length)
                      : format(0)}
                  </span>
                </div>
                <div className="flex justify-between flex-wrap gap-1 text-sm md:text-base">
                  <span>متوسط هامش الربح:</span>
                  <span className="font-medium">
                    {products.length > 0 
                      ? (((products.reduce((acc, curr) => acc + curr.price, 0) - 
                           products.reduce((acc, curr) => acc + curr.cost, 0)) / 
                           products.reduce((acc, curr) => acc + curr.price, 0)) * 100).toFixed(2)
                      : 0}%
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between pt-2 flex-wrap gap-1 text-sm md:text-base">
                  <span className="font-medium">الربح السنوي المتوقع:</span>
                  <span className="font-bold text-primary">
                    {format(annualProfit)}
                  </span>
                </div>
                {initialInvestment > 0 && (
                  <div className="flex justify-between flex-wrap gap-1 text-sm md:text-base">
                    <span className="font-medium">فترة استرداد الاستثمار:</span>
                    <span className="font-medium">
                      {annualProfit > 0
                        ? `${(initialInvestment / annualProfit).toFixed(2)} سنة`
                        : 'غير محدد'}
                    </span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BreakevenAnalysisCard;
