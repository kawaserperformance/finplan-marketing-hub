
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CostBreakdown } from './types';

interface OperatingCostsCardProps {
  costBreakdown: CostBreakdown;
  onChange: (costBreakdown: CostBreakdown) => void;
  calculateTotalOperatingCosts: () => number;
  calculateAnnualExpenses: () => number;
  formatCurrency: (value: number) => string;
}

const OperatingCostsCard: React.FC<OperatingCostsCardProps> = ({
  costBreakdown,
  onChange,
  calculateTotalOperatingCosts,
  calculateAnnualExpenses,
  formatCurrency
}) => {
  const handleCostChange = (field: keyof CostBreakdown) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    onChange({
      ...costBreakdown,
      [field]: value
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">تكاليف التشغيل الشهرية</CardTitle>
        <CardDescription>
          أدخل تفاصيل التكاليف التشغيلية الشهرية لنشاطك التجاري
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* تكلفة الإيجار */}
            <div className="space-y-2">
              <Label htmlFor="rent-cost">الإيجار</Label>
              <Input
                type="number"
                id="rent-cost"
                value={costBreakdown.rent}
                onChange={handleCostChange('rent')}
                className="text-left"
                dir="ltr"
              />
            </div>
            
            {/* تكلفة المرافق */}
            <div className="space-y-2">
              <Label htmlFor="utilities-cost">المرافق (كهرباء، ماء، إنترنت، إلخ)</Label>
              <Input
                type="number"
                id="utilities-cost"
                value={costBreakdown.utilities}
                onChange={handleCostChange('utilities')}
                className="text-left"
                dir="ltr"
              />
            </div>
            
            {/* تكلفة الرواتب */}
            <div className="space-y-2">
              <Label htmlFor="salaries-cost">الرواتب</Label>
              <Input
                type="number"
                id="salaries-cost"
                value={costBreakdown.salaries}
                onChange={handleCostChange('salaries')}
                className="text-left"
                dir="ltr"
              />
            </div>
            
            {/* تكلفة التسويق */}
            <div className="space-y-2">
              <Label htmlFor="marketing-cost">التسويق</Label>
              <Input
                type="number"
                id="marketing-cost"
                value={costBreakdown.marketing}
                onChange={handleCostChange('marketing')}
                className="text-left"
                dir="ltr"
              />
            </div>
            
            {/* تكاليف أخرى */}
            <div className="space-y-2">
              <Label htmlFor="other-cost">تكاليف أخرى</Label>
              <Input
                type="number"
                id="other-cost"
                value={costBreakdown.other}
                onChange={handleCostChange('other')}
                className="text-left"
                dir="ltr"
              />
            </div>
          </div>
          
          <div className="pt-4 border-t">
            <div className="flex justify-between text-sm mb-2">
              <span>إجمالي التكاليف الشهرية:</span>
              <span className="font-bold">{formatCurrency(calculateTotalOperatingCosts())}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>إجمالي التكاليف السنوية:</span>
              <span className="font-bold">{formatCurrency(calculateAnnualExpenses())}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OperatingCostsCard;
