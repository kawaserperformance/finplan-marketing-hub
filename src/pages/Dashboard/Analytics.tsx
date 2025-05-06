
import React, { useState } from 'react';
import { useBusinesses } from '@/hooks/useBusinesses';
import AnalyticsDashboard from '@/components/Dashboard/AnalyticsDashboard';
import AnalyticsOverviewCard from '@/components/Dashboard/AnalyticsOverviewCard';
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Analytics = () => {
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  
  const overviewData = [
    { month: 'يناير', إيرادات: 18000, مصروفات: 12000, أرباح: 6000 },
    { month: 'فبراير', إيرادات: 22000, مصروفات: 14000, أرباح: 8000 },
    { month: 'مارس', إيرادات: 25000, مصروفات: 15000, أرباح: 10000 },
    { month: 'أبريل', إيرادات: 27000, مصروفات: 16000, أرباح: 11000 },
    { month: 'مايو', إيرادات: 30000, مصروفات: 17000, أرباح: 13000 },
    { month: 'يونيو', إيرادات: 35000, مصروفات: 19000, أرباح: 16000 },
  ];

  if (loadingBusinesses) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">التحليلات والمؤشرات</h1>
        <p className="text-muted-foreground mt-2">تحليلات متقدمة وعرض مرئي للمؤشرات الرئيسية لنشاطك التجاري</p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-center text-center">
              <h3 className="text-lg font-semibold mb-2">لا يوجد أعمال تجارية</h3>
              <p className="text-muted-foreground mb-4">
                قم بإنشاء نشاط تجاري أولاً لعرض التحليلات والمؤشرات
              </p>
              <a 
                href="/dashboard/new-business" 
                className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 transition-colors"
              >
                إنشاء نشاط تجاري
              </a>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center mb-4">
                <span className="text-sm font-medium ml-2">اختر النشاط التجاري:</span>
                <Select
                  value={selectedBusinessId}
                  onValueChange={setSelectedBusinessId}
                >
                  <SelectTrigger className="w-[240px]">
                    <SelectValue placeholder="اختر النشاط التجاري" />
                  </SelectTrigger>
                  <SelectContent>
                    {businesses.map((business) => (
                      <SelectItem key={business.id} value={business.id}>
                        {business.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <AnalyticsOverviewCard 
            title="نظرة عامة على الأداء"
            description="مؤشرات الأداء المالي على مدار الأشهر الستة الماضية"
            data={overviewData}
          />

          <AnalyticsDashboard />
        </>
      )}
    </div>
  );
};

export default Analytics;
