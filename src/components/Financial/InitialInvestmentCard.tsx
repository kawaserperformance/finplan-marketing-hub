
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InitialInvestmentCardProps {
  initialInvestment: number;
  onChange: (value: number) => void;
  formatCurrency: (value: number) => string;
}

const InitialInvestmentCard: React.FC<InitialInvestmentCardProps> = ({
  initialInvestment,
  onChange,
  formatCurrency
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    onChange(value);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">الاستثمار الأولي</CardTitle>
        <CardDescription>
          أدخل قيمة الاستثمار الأولي المطلوب لبدء النشاط التجاري
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="initial-investment">مبلغ الاستثمار الأولي</Label>
            <Input
              type="number"
              id="initial-investment"
              value={initialInvestment}
              onChange={handleChange}
              className="text-left"
              dir="ltr"
            />
          </div>
          
          <div className="bg-muted/30 p-4 rounded-lg">
            <h4 className="font-semibold">القيمة الحالية:</h4>
            <div className="flex justify-between items-baseline mt-2">
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(initialInvestment)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              يؤثر الاستثمار الأولي على تحليل نقطة التعادل وفترة استرداد رأس المال
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InitialInvestmentCard;
