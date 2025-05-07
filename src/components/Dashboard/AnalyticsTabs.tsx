
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsContent, TabsTrigger } from '@/components/ui/tabs';
import { Activity } from 'lucide-react';
import AnalyticsOverviewCard from './AnalyticsOverviewCard';

interface AnalyticsTabsProps {
  overviewData: Array<{
    month: string;
    إيرادات: number;
    مصروفات: number;
    أرباح: number;
  }>;
  costDistributionData: Array<{
    name: string;
    value: number;
  }>;
}

const AnalyticsTabs: React.FC<AnalyticsTabsProps> = ({ overviewData, costDistributionData }) => {
  const [activeTab, setActiveTab] = useState("overview");
  
  return (
    <Card className="border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          تحليل الأداء
        </CardTitle>
        <CardDescription>
          مؤشرات الأداء الرئيسية ومعلومات تحليلية حول نشاطك التجاري
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full justify-start border-b bg-transparent ps-6 h-12">
            <TabsTrigger value="overview" className="data-[state=active]:border-b-2 border-primary">النظرة العامة</TabsTrigger>
            <TabsTrigger value="costs" className="data-[state=active]:border-b-2 border-primary">توزيع التكاليف</TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:border-b-2 border-primary">الاتجاهات</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="p-6">
            <AnalyticsOverviewCard 
              title="" 
              data={overviewData}
              chartType="area"
            />
          </TabsContent>
          
          <TabsContent value="costs" className="p-6">
            <div className="h-[300px]">
              <AnalyticsOverviewCard 
                title="" 
                data={costDistributionData}
                chartType="pie"
              />
            </div>
          </TabsContent>
          
          <TabsContent value="trends" className="p-6">
            <div className="h-[300px]">
              <AnalyticsOverviewCard 
                title="" 
                data={overviewData}
                chartType="bar"
              />
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AnalyticsTabs;
