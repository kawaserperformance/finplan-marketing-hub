
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BreakEvenData } from '@/types/breakEven';

interface BreakEvenFormProps {
  data: BreakEvenData;
  onChange: (field: keyof BreakEvenData, value: number) => void;
  loading?: boolean;
  formatCurrency: (value: number) => string;
}

const BreakEvenForm: React.FC<BreakEvenFormProps> = ({
  data,
  onChange,
  loading = false,
  formatCurrency
}) => {
  const handleChange = (field: keyof BreakEvenData, value: string) => {
    const numValue = parseFloat(value) || 0;
    onChange(field, numValue);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>بيانات تحليل نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fixedCosts">التكاليف الثابتة</Label>
            <Input
              id="fixedCosts"
              type="number"
              value={data.fixedCosts}
              onChange={(e) => handleChange('fixedCosts', e.target.value)}
              className="mt-1"
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground mt-1">
              التكاليف التي لا تتغير مع تغير حجم الإنتاج أو المبيعات
            </p>
          </div>

          <div>
            <Label htmlFor="unitPrice">سعر بيع الوحدة</Label>
            <Input
              id="unitPrice"
              type="number"
              value={data.unitPrice}
              onChange={(e) => handleChange('unitPrice', e.target.value)}
              className="mt-1"
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground mt-1">
              متوسط سعر بيع الوحدة من المنتج أو الخدمة
            </p>
          </div>

          <div>
            <Label htmlFor="unitVariableCost">التكلفة المتغيرة للوحدة</Label>
            <Input
              id="unitVariableCost"
              type="number"
              value={data.unitVariableCost}
              onChange={(e) => handleChange('unitVariableCost', e.target.value)}
              className="mt-1"
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground mt-1">
              التكلفة التي تتغير مع كل وحدة إنتاج أو بيع
            </p>
          </div>

          <div>
            <Label htmlFor="monthlySales">المبيعات الشهرية (عدد الوحدات)</Label>
            <Input
              id="monthlySales"
              type="number"
              value={data.monthlySales}
              onChange={(e) => handleChange('monthlySales', e.target.value)}
              className="mt-1"
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground mt-1">
              متوسط عدد الوحدات المباعة شهرياً
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h3 className="font-medium text-lg mb-2">المؤشرات الرئيسية</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">سعر البيع للوحدة:</p>
              <p className="font-bold">{formatCurrency(data.unitPrice)}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">هامش الربح للوحدة:</p>
              <p className="font-bold">
                {formatCurrency(data.unitPrice - data.unitVariableCost)}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">نسبة هامش المساهمة:</p>
              <p className="font-bold">
                {data.unitPrice > 0
                  ? `${(((data.unitPrice - data.unitVariableCost) / data.unitPrice) * 100).toFixed(1)}%`
                  : '0%'}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">إجمالي التكاليف الثابتة:</p>
              <p className="font-bold">{formatCurrency(data.fixedCosts)}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BreakEvenForm;
