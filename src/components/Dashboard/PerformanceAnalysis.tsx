
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LineChart } from 'lucide-react';
import AnalyticsOverviewCard from './AnalyticsOverviewCard';
import { useCurrency } from '@/contexts/CurrencyContext';

interface PerformanceData {
  month: string;
  إيرادات: number;
  مصروفات: number;
  أرباح: number;
}

interface PerformanceAnalysisProps {
  data: PerformanceData[];
}

const PerformanceAnalysis: React.FC<PerformanceAnalysisProps> = ({ data }) => {
  const { formatCurrency } = useCurrency();

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LineChart className="h-5 w-5 text-primary" />
          اتجاهات الأداء
        </CardTitle>
        <CardDescription>
          تحليل اتجاهات مؤشرات الأداء الرئيسية خلال الفترة الماضية
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <AnalyticsOverviewCard 
            title="" 
            data={data}
            chartType="area"
          />
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-muted/20 p-4 rounded-lg">
            <div className="text-sm font-medium text-muted-foreground">معدل النمو</div>
            <div className="text-2xl font-bold mt-1">+15.2%</div>
          </div>
          <div className="bg-muted/20 p-4 rounded-lg">
            <div className="text-sm font-medium text-muted-foreground">متوسط الربح</div>
            <div className="text-2xl font-bold mt-1">{formatCurrency(10500)}</div>
          </div>
          <div className="bg-muted/20 p-4 rounded-lg">
            <div className="text-sm font-medium text-muted-foreground">عائد الاستثمار</div>
            <div className="text-2xl font-bold mt-1">23.4%</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceAnalysis;
