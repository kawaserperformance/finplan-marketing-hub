
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign } from "lucide-react";
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

interface InitialInvestmentCardProps {
  initialInvestment: number;
  onChange: (value: number) => void;
}

const InitialInvestmentCard = ({ initialInvestment, onChange }: InitialInvestmentCardProps) => {
  const { symbol } = useCurrencyFormat();
  
  return (
    <Card className="md:col-span-5 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <DollarSign className="h-5 w-5 text-primary" />
          <CardTitle>الاستثمار الأولي</CardTitle>
        </div>
        <CardDescription className="text-base">
          حدد رأس المال الاستثماري المطلوب لبدء النشاط التجاري
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="initial_investment">الاستثمار الأولي</Label>
            <Input
              id="initial_investment"
              type="number"
              value={initialInvestment}
              onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
              className="border-2 focus:border-primary"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InitialInvestmentCard;
