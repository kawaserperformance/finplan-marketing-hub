
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Coins, TrendingUp, Clock } from 'lucide-react';

interface FinancialMetricsCardProps {
  title: string;
  value: string;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: 'coins' | 'trending' | 'clock';
}

const FinancialMetricsCard: React.FC<FinancialMetricsCardProps> = ({
  title,
  value,
  description,
  trend = 'neutral',
  icon = 'trending'
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'coins':
        return <Coins className="h-4 w-4" />;
      case 'clock':
        return <Clock className="h-4 w-4" />;
      case 'trending':
      default:
        return <TrendingUp className="h-4 w-4" />;
    }
  };
  
  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      case 'neutral':
      default:
        return 'text-primary';
    }
  };
  
  return (
    <Card className="bg-muted/20 hover:bg-muted/30 transition-colors">
      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium">
          <div className="flex items-center space-x-2 space-x-reverse">
            <span className="bg-muted/30 p-1 rounded">{getIcon()}</span>
            <span>{title}</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold flex items-baseline">
          <span className={getTrendColor()}>{value}</span>
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default FinancialMetricsCard;
