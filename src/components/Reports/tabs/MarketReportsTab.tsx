
import React from 'react';
import FinancialReportsChart from '@/components/Financial/FinancialReportsChart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface MarketReportsTabProps {
  marketShareData: any[];
}

export const MarketReportsTab = ({ marketShareData }: MarketReportsTabProps) => {
  return (
    <div className="grid grid-cols-1 gap-6">
      <Card className="shadow-sm hover:shadow-md transition-all duration-300 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl">تطور الحصة السوقية</CardTitle>
          <CardDescription>نمو الحصة السوقية مقارنة بحجم السوق الكلي</CardDescription>
        </CardHeader>
        <CardContent>
          <FinancialReportsChart
            title=""
            description=""
            data={marketShareData}
            type="area"
            dataKeys={['marketSize', 'yourShare']}
            colors={['#0ea5e9', '#29e45c']}
            allowPeriodToggle={false}
          />
        </CardContent>
      </Card>
      
      <Card className="shadow-sm hover:shadow-md transition-all duration-300 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl">تحليل المنافسين</CardTitle>
          <CardDescription>مقارنة مع المنافسين الرئيسيين في السوق</CardDescription>
        </CardHeader>
        <CardContent>
          <FinancialReportsChart
            title=""
            description=""
            data={[
              { name: 'السعر', you: 7, competitor1: 8, competitor2: 6 },
              { name: 'الجودة', you: 8, competitor1: 9, competitor2: 7 },
              { name: 'خدمة العملاء', you: 9, competitor1: 7, competitor2: 8 },
              { name: 'الحصة السوقية', you: 25, competitor1: 35, competitor2: 20 },
              { name: 'الوعي بالعلامة', you: 6, competitor1: 9, competitor2: 7 }
            ]}
            type="bar"
            dataKeys={['you', 'competitor1', 'competitor2']}
            colors={['#29e45c', '#f97316', '#0ea5e9']}
            yAxisLabel="التقييم (من 10)"
            allowPeriodToggle={false}
          />
        </CardContent>
      </Card>
    </div>
  );
};
