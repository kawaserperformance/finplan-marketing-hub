
import React from 'react';
import { FinancialReportsChart } from '@/components/Financial/FinancialReportsChart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, UserCheck, Award } from "lucide-react";

interface MarketReportsTabProps {
  marketShareData: any[];
}

export const MarketReportsTab = ({ marketShareData }: MarketReportsTabProps) => {
  return (
    <div className="grid grid-cols-1 gap-6">
      <Card className="shadow-sm hover:shadow-md transition-all duration-300 bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-5 w-5 text-primary" />
            <CardTitle className="text-xl">تطور الحصة السوقية</CardTitle>
          </div>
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
            legendLabels={{'marketSize': 'حجم السوق', 'yourShare': 'حصتك السوقية'}}
          />
        </CardContent>
      </Card>
      
      <Card className="shadow-sm hover:shadow-md transition-all duration-300 bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-1">
            <Award className="h-5 w-5 text-primary" />
            <CardTitle className="text-xl">تحليل المنافسين</CardTitle>
          </div>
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
            type="radar"
            dataKeys={['you', 'competitor1', 'competitor2']}
            colors={['#29e45c', '#f97316', '#0ea5e9']}
            yAxisLabel="التقييم (من 10)"
            allowPeriodToggle={false}
            legendLabels={{'you': 'نشاطك', 'competitor1': 'المنافس الأول', 'competitor2': 'المنافس الثاني'}}
          />
        </CardContent>
      </Card>
      
      <Card className="shadow-sm hover:shadow-md transition-all duration-300 bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-1">
            <UserCheck className="h-5 w-5 text-primary" />
            <CardTitle className="text-xl">تقييم شرائح العملاء</CardTitle>
          </div>
          <CardDescription>تحليل وتوزيع الشرائح المستهدفة في السوق</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <FinancialReportsChart
              title=""
              description=""
              data={[
                { name: 'شريحة A', value: 40 },
                { name: 'شريحة B', value: 30 },
                { name: 'شريحة C', value: 20 },
                { name: 'شريحة D', value: 10 }
              ]}
              type="pie"
              dataKeys={['value']}
              colors={['#29e45c', '#0ea5e9', '#f97316', '#8884d8']}
              allowPeriodToggle={false}
            />
            <FinancialReportsChart
              title=""
              description=""
              data={[
                { name: 'شريحة A', customers: 350, revenue: 500000 },
                { name: 'شريحة B', customers: 270, revenue: 400000 },
                { name: 'شريحة C', customers: 180, revenue: 300000 },
                { name: 'شريحة D', customers: 90, revenue: 150000 }
              ]}
              type="bar"
              dataKeys={['customers', 'revenue']}
              colors={['#0ea5e9', '#29e45c']}
              allowPeriodToggle={false}
              legendLabels={{'customers': 'عدد العملاء', 'revenue': 'الإيرادات'}}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketReportsTab;
