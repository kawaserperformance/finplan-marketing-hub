
import React from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calculator } from 'lucide-react';

export const BreakEvenCalculator = () => {
  const { breakEvenData, setBreakEvenData, breakEvenPoint, breakEvenRevenue, contributionMargin } = useBreakEven();

  const handleInputChange = (field: keyof typeof breakEvenData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setBreakEvenData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          حاسبة نقطة التعادل
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="fixedCosts">التكاليف الثابتة الشهرية</Label>
              <Input
                id="fixedCosts"
                type="number"
                value={breakEvenData.fixedCosts}
                onChange={handleInputChange('fixedCosts')}
              />
            </div>
            
            <div>
              <Label htmlFor="unitPrice">سعر بيع الوحدة</Label>
              <Input
                id="unitPrice"
                type="number"
                value={breakEvenData.unitPrice}
                onChange={handleInputChange('unitPrice')}
              />
            </div>
            
            <div>
              <Label htmlFor="unitVariableCost">تكلفة الوحدة المتغيرة</Label>
              <Input
                id="unitVariableCost"
                type="number"
                value={breakEvenData.unitVariableCost}
                onChange={handleInputChange('unitVariableCost')}
              />
            </div>
            
            <div>
              <Label htmlFor="monthlySales">المبيعات الشهرية (وحدات)</Label>
              <Input
                id="monthlySales"
                type="number"
                value={breakEvenData.monthlySales}
                onChange={handleInputChange('monthlySales')}
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <Alert className="bg-green-50">
              <AlertDescription>
                <div className="space-y-1">
                  <p className="text-lg font-medium">نتائج الحساب:</p>
                  <p>نقطة التعادل: <span className="font-bold text-primary">{breakEvenPoint.toLocaleString()} وحدة</span></p>
                  <p>الإيرادات عند نقطة التعادل: <span className="font-bold text-primary">{breakEvenRevenue.toLocaleString()} ريال</span></p>
                  <p>هامش المساهمة للوحدة: <span className="font-bold text-primary">{contributionMargin.toLocaleString()} ريال</span></p>
                </div>
              </AlertDescription>
            </Alert>
            
            <div className="mt-4 space-y-2">
              <h4 className="font-medium">الوضع الحالي مقارنة بنقطة التعادل</h4>
              <div className="bg-muted/20 p-3 rounded-md">
                {breakEvenData.monthlySales > breakEvenPoint ? (
                  <p className="text-green-600">
                    المبيعات الحالية ({breakEvenData.monthlySales.toLocaleString()} وحدة) أعلى من نقطة التعادل بنسبة {((breakEvenData.monthlySales / breakEvenPoint - 1) * 100).toFixed(1)}%. هذا يعني أن نشاطك التجاري يحقق أرباحاً.
                  </p>
                ) : breakEvenData.monthlySales < breakEvenPoint ? (
                  <p className="text-red-600">
                    المبيعات الحالية ({breakEvenData.monthlySales.toLocaleString()} وحدة) أقل من نقطة التعادل بنسبة {((1 - breakEvenData.monthlySales / breakEvenPoint) * 100).toFixed(1)}%. يجب زيادة المبيعات أو تقليل التكاليف للوصول إلى نقطة التعادل.
                  </p>
                ) : (
                  <p className="text-amber-600">
                    المبيعات الحالية تساوي بالضبط نقطة التعادل. هذا يعني أن نشاطك التجاري لا يحقق ربحاً ولا خسارة.
                  </p>
                )}
              </div>
            </div>
            
            <div className="mt-4">
              <h4 className="font-medium">توصيات لتحسين نقطة التعادل:</h4>
              <ul className="list-disc list-inside space-y-1 mt-2 text-sm text-muted-foreground">
                <li>زيادة سعر البيع إذا كان السوق يسمح بذلك</li>
                <li>تقليل التكاليف المتغيرة من خلال تحسين الكفاءة</li>
                <li>خفض التكاليف الثابتة قدر الإمكان</li>
                <li>زيادة حجم المبيعات لتجاوز نقطة التعادل</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
