
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

interface CostBreakdown {
  rent: number;
  utilities: number;
  salaries: number;
  marketing: number;
  other: number;
}

interface OperatingCostsCardProps {
  costBreakdown: CostBreakdown;
  onChange: (costs: CostBreakdown) => void;
  calculateTotalOperatingCosts: () => number;
  calculateAnnualExpenses: () => number;
}

const OperatingCostsCard = ({ 
  costBreakdown, 
  onChange, 
  calculateTotalOperatingCosts, 
  calculateAnnualExpenses 
}: OperatingCostsCardProps) => {
  const { format, symbol } = useCurrencyFormat();

  return (
    <Card className="md:col-span-7 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Calculator className="h-5 w-5 text-primary" />
          <CardTitle>تكاليف التشغيل الشهرية</CardTitle>
        </div>
        <CardDescription className="text-base">
          حدد تكاليف التشغيل الشهرية المتوقعة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rent">الإيجار</Label>
              <Input
                id="rent"
                type="number"
                value={costBreakdown.rent}
                onChange={(e) => onChange({ ...costBreakdown, rent: parseFloat(e.target.value) || 0 })}
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="utilities">المرافق (كهرباء، ماء، إنترنت)</Label>
              <Input
                id="utilities"
                type="number"
                value={costBreakdown.utilities}
                onChange={(e) => onChange({ ...costBreakdown, utilities: parseFloat(e.target.value) || 0 })}
                className="border-2 focus:border-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="salaries">الرواتب والأجور</Label>
              <Input
                id="salaries"
                type="number"
                value={costBreakdown.salaries}
                onChange={(e) => onChange({ ...costBreakdown, salaries: parseFloat(e.target.value) || 0 })}
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="marketing">التسويق والإعلان</Label>
              <Input
                id="marketing"
                type="number"
                value={costBreakdown.marketing}
                onChange={(e) => onChange({ ...costBreakdown, marketing: parseFloat(e.target.value) || 0 })}
                className="border-2 focus:border-primary"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="other">تكاليف أخرى</Label>
            <Input
              id="other"
              type="number"
              value={costBreakdown.other}
              onChange={(e) => onChange({ ...costBreakdown, other: parseFloat(e.target.value) || 0 })}
              className="border-2 focus:border-primary"
            />
          </div>
          <div className="pt-2 p-3 bg-muted/20 rounded-lg border">
            <div className="flex justify-between items-center">
              <span className="font-medium">إجمالي التكاليف الشهرية:</span>
              <span className="text-lg font-bold text-primary">{format(calculateTotalOperatingCosts())}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="font-medium">التكاليف السنوية المتوقعة:</span>
              <span className="text-lg font-bold">{format(calculateAnnualExpenses())}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OperatingCostsCard;
