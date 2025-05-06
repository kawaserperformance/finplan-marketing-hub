
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, BarChart3, TrendingUp, Database } from "lucide-react";
import { useBusinesses } from '@/hooks/useBusinesses';
import FinancialReportsChart from '@/components/Financial/FinancialReportsChart';
import MarketingExportOptions from '@/components/Marketing/MarketingExportOptions';
import { 
  fetchFinancialReportData, 
  fetchMarketingReportData, 
  fetchMarketReportData, 
  ReportPeriod, 
  ReportType 
} from '@/services/marketingReports';

const Reports = () => {
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  const [loading, setLoading] = useState<boolean>(true);
  const [reportType, setReportType] = useState<ReportType>(ReportType.ADVANCED);
  const [reportPeriod, setReportPeriod] = useState<ReportPeriod>(ReportPeriod.MONTHLY);
  
  // بيانات التقارير
  const [cashFlowData, setCashFlowData] = useState<any[]>([]);
  const [marketShareData, setMarketShareData] = useState<any[]>([]);
  const [channelPerformanceData, setChannelPerformanceData] = useState<any[]>([]);
  
  // جلب البيانات عند تغيير النشاط التجاري أو فترة التقرير
  useEffect(() => {
    const fetchData = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        // جلب بيانات التدفق النقدي
        const cashFlowResult = await fetchFinancialReportData('cashflow', {
          businessId: selectedBusinessId,
          reportType: reportType,
          period: reportPeriod
        });
        setCashFlowData(cashFlowResult.data);
        
        // جلب بيانات الحصة السوقية
        const marketShareResult = await fetchMarketReportData('market-share', {
          businessId: selectedBusinessId,
          reportType: reportType,
          period: reportPeriod
        });
        setMarketShareData(marketShareResult.trends);
        
        // جلب بيانات أداء القنوات التسويقية
        const channelResult = await fetchMarketingReportData('channels', {
          businessId: selectedBusinessId,
          reportType: reportType,
          period: reportPeriod
        });
        setChannelPerformanceData(channelResult.data);
        
      } catch (error) {
        console.error('Error fetching report data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [selectedBusinessId, reportPeriod, reportType]);
  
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
        <h1 className="text-3xl font-bold">التقارير والتحليلات</h1>
        <p className="text-muted-foreground mt-2">تقارير مالية وتسويقية متقدمة لنشاطك التجاري</p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال تجارية</CardTitle>
            <CardDescription>
              لا يمكنك عرض تقارير حتى تقوم بإنشاء نشاط تجاري أولاً
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Database className="h-5 w-5 text-primary" />
                <CardTitle>إعدادات التقارير</CardTitle>
              </div>
              <CardDescription>
                اختر النشاط التجاري ونوع التقرير والفترة الزمنية
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="text-sm font-medium mb-1 block">النشاط التجاري</label>
                  <Select
                    value={selectedBusinessId}
                    onValueChange={setSelectedBusinessId}
                  >
                    <SelectTrigger>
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
                
                <div>
                  <label className="text-sm font-medium mb-1 block">نوع التقرير</label>
                  <Select
                    value={reportType}
                    onValueChange={(value) => setReportType(value as ReportType)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع التقرير" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ReportType.BASIC}>أساسي</SelectItem>
                      <SelectItem value={ReportType.ADVANCED}>متقدم</SelectItem>
                      <SelectItem value={ReportType.COMPREHENSIVE}>شامل</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-1 block">الفترة الزمنية</label>
                  <Select
                    value={reportPeriod}
                    onValueChange={(value) => setReportPeriod(value as ReportPeriod)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الفترة الزمنية" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ReportPeriod.MONTHLY}>شهرية</SelectItem>
                      <SelectItem value={ReportPeriod.QUARTERLY}>ربع سنوية</SelectItem>
                      <SelectItem value={ReportPeriod.YEARLY}>سنوية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <Tabs defaultValue="financial" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="financial">التقارير المالية</TabsTrigger>
                  <TabsTrigger value="marketing">تقارير التسويق</TabsTrigger>
                  <TabsTrigger value="market">تقارير السوق</TabsTrigger>
                </TabsList>
                
                <TabsContent value="financial" className="space-y-6 mt-6">
                  <FinancialReportsChart
                    title="التدفق النقدي"
                    description="تحليل الإيرادات والمصروفات والأرباح على مدار الفترة"
                    data={cashFlowData}
                    type="bar"
                    dataKeys={['income', 'expenses', 'profit']}
                    allowPeriodToggle={false}
                  />
                  
                  <FinancialReportsChart
                    title="مؤشرات الأداء الرئيسية (KPIs)"
                    description="مقارنة مؤشرات الأداء الرئيسية مع الأهداف المحددة"
                    data={[
                      { name: 'العائد على الاستثمار', actual: 32, target: 35 },
                      { name: 'هامش الربح', actual: 28, target: 30 },
                      { name: 'نسبة المصروفات', actual: 45, target: 40 },
                      { name: 'معدل النمو', actual: 12, target: 15 }
                    ]}
                    type="bar"
                    dataKeys={['actual', 'target']}
                    colors={['#29e45c', '#f97316']}
                    yAxisLabel="النسبة المئوية (%)"
                    allowPeriodToggle={false}
                  />
                </TabsContent>
                
                <TabsContent value="marketing" className="space-y-6 mt-6">
                  <FinancialReportsChart
                    title="أداء القنوات التسويقية"
                    description="مقارنة أداء القنوات التسويقية المختلفة"
                    data={channelPerformanceData}
                    type="bar"
                    dataKeys={['value']}
                    colors={['#0ea5e9']}
                    allowPeriodToggle={false}
                  />
                  
                  <FinancialReportsChart
                    title="تحليل تكلفة اكتساب العملاء (CAC) والقيمة العمرية للعميل (LTV)"
                    description="مقارنة تكلفة اكتساب العملاء مع القيمة العمرية لهم"
                    data={[
                      { name: 'وسائل التواصل', cac: 120, ltv: 450, ratio: 3.75 },
                      { name: 'محركات البحث', cac: 200, ltv: 800, ratio: 4 },
                      { name: 'الإعلانات المدفوعة', cac: 250, ltv: 950, ratio: 3.8 },
                      { name: 'التسويق بالمحتوى', cac: 80, ltv: 600, ratio: 7.5 },
                      { name: 'البريد الإلكتروني', cac: 30, ltv: 380, ratio: 12.67 }
                    ]}
                    type="line"
                    dataKeys={['cac', 'ltv']}
                    colors={['#f97316', '#29e45c']}
                    yAxisLabel="القيمة (ريال)"
                    allowPeriodToggle={false}
                  />
                </TabsContent>
                
                <TabsContent value="market" className="space-y-6 mt-6">
                  <FinancialReportsChart
                    title="تطور الحصة السوقية"
                    description="نمو الحصة السوقية مقارنة بحجم السوق الكلي"
                    data={marketShareData}
                    type="area"
                    dataKeys={['marketSize', 'yourShare']}
                    colors={['#0ea5e9', '#29e45c']}
                    allowPeriodToggle={false}
                  />
                  
                  <FinancialReportsChart
                    title="تحليل المنافسين"
                    description="مقارنة مع المنافسين الرئيسيين في السوق"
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
                </TabsContent>
              </Tabs>
              
              <MarketingExportOptions businessName={businesses.find(b => b.id === selectedBusinessId)?.name} />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Reports;
