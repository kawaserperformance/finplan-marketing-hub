
import React from 'react';
import { BarChart3, TrendingUp } from "lucide-react";
import { CardDescription, CardTitle } from "@/components/ui/card";
import ChartPeriodSelector from './ChartPeriodSelector';

interface ChartHeaderProps {
  title: string;
  description?: string;
  type: 'bar' | 'line' | 'area';
  allowPeriodToggle?: boolean;
  period?: 'monthly' | 'quarterly' | 'yearly';
  onPeriodChange?: (value: 'monthly' | 'quarterly' | 'yearly') => void;
}

const ChartHeader = ({ 
  title, 
  description, 
  type, 
  allowPeriodToggle = true,
  period = 'monthly',
  onPeriodChange = () => {}
}: ChartHeaderProps) => {
  return (
    <div className="flex flex-row items-center justify-between pb-2">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          {type === 'bar' ? (
            <BarChart3 className="h-5 w-5 text-primary" />
          ) : (
            <TrendingUp className="h-5 w-5 text-primary" />
          )}
          <CardTitle>{title}</CardTitle>
        </div>
        {description && <CardDescription>{description}</CardDescription>}
      </div>
      
      {allowPeriodToggle && (
        <ChartPeriodSelector 
          period={period} 
          onPeriodChange={onPeriodChange} 
        />
      )}
    </div>
  );
};

export default ChartHeader;
