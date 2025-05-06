
import React from 'react';
import { Users, MousePointerClick, TrendingUp } from "lucide-react";
import { ChannelMetricCardProps } from './types';

const MetricCard = ({ icon, label, value }: ChannelMetricCardProps) => {
  return (
    <div className="flex items-center p-4 border rounded-lg bg-muted/20">
      {icon}
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
      </div>
    </div>
  );
};

interface MetricsCardsProps {
  totalImpressions: number;
  totalClicks: number;
  averageConversionRate: string;
}

const MetricsCards = ({ totalImpressions, totalClicks, averageConversionRate }: MetricsCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <MetricCard 
        icon={<Users className="h-8 w-8 text-primary ml-3" />}
        label="إجمالي المشاهدات"
        value={totalImpressions.toLocaleString()}
      />
      
      <MetricCard 
        icon={<MousePointerClick className="h-8 w-8 text-primary ml-3" />}
        label="إجمالي النقرات"
        value={totalClicks.toLocaleString()}
      />
      
      <MetricCard 
        icon={<TrendingUp className="h-8 w-8 text-primary ml-3" />}
        label="معدل التحويل"
        value={`${averageConversionRate}%`}
      />
    </div>
  );
};

export default MetricsCards;
