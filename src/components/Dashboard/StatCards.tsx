
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CircleDollarSign, Users, TrendingUp, BarChart3 } from 'lucide-react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isUp: boolean;
  };
  bgColor?: string;
}

export const StatCard = ({ title, value, icon, trend, bgColor = "bg-primary/10" }: StatCardProps) => (
  <Card className="overflow-hidden transition-all duration-300 hover:shadow-md">
    <CardContent className="p-6">
      <div className="flex justify-between items-start">
        <div className={`${bgColor} p-2 rounded-full`}>
          {icon}
        </div>
        {trend && (
          <div className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1
            ${trend.isUp ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {trend.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {trend.value}
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
      </div>
    </CardContent>
  </Card>
);

interface StatCardsProps {
  stats: Array<{
    title: string;
    value: string;
    icon: React.ReactNode;
    trend?: {
      value: string;
      isUp: boolean;
    };
    bgColor?: string;
  }>;
}

const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard 
          key={index}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          trend={stat.trend}
          bgColor={stat.bgColor}
        />
      ))}
    </div>
  );
};

export default StatCards;
