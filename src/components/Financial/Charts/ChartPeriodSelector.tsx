
import React from 'react';
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ChartPeriodSelectorProps {
  period: 'monthly' | 'quarterly' | 'yearly';
  onPeriodChange: (value: 'monthly' | 'quarterly' | 'yearly') => void;
}

const ChartPeriodSelector = ({ period, onPeriodChange }: ChartPeriodSelectorProps) => {
  return (
    <div className="flex items-center space-x-2 space-x-reverse">
      <Label htmlFor="dataPeriod" className="ml-2">الفترة الزمنية:</Label>
      <Select
        value={period}
        onValueChange={(value) => onPeriodChange(value as any)}
      >
        <SelectTrigger id="dataPeriod" className="w-32">
          <SelectValue placeholder="اختر الفترة" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="monthly">شهري</SelectItem>
          <SelectItem value="quarterly">ربع سنوي</SelectItem>
          <SelectItem value="yearly">سنوي</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ChartPeriodSelector;
