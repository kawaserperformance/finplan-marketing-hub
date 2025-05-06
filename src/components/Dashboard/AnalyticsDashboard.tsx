
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer } from "@/components/ui/chart";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, BarChart2, PieChart as PieChartIcon, Users } from "lucide-react";
import { useBusinesses } from '@/hooks/useBusinesses';

interface AnalyticsData {
  financialPerformance: {
    months: string[];
    revenue: number[];
    expenses: number[];
    profits: number[];
  };
  marketingEfficiency: {
    channels: string[];
    roi: number[];
    conversions: number[];
  };
  marketShare: {
    name: string;
    value: number;
    color: string;
  }[];
}

const AnalyticsDashboard: React.FC = () => {
  const { businesses, selectedBusinessId } = useBusinesses();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  
  // محاكاة جلب البيانات التحليلية
  useEffect(() => {
    if (selectedBusinessId) {
      setLoading(true);
      // في تطبيق واقعي، هنا يتم استدعاء API لجلب البيانات التحليلية
      setTimeout(() => {
        // بيانات تجريبية للعرض
        const mockData: AnalyticsData = {
          financialPerformance: {
            months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
            revenue: [5000, 6200, 7800, 8500, 9100, 12000],
            expenses: [3200, 3800, 4100, 4800, 5100, 5600],
            profits: [1800, 2400, 3700, 3700, 4000, 6400],
          },
          marketingEfficiency: {
            channels: ['وسائل التواصل', 'البريد الإلكتروني', 'محركات البحث', 'الإعلانات', 'التسويق بالمحتوى'],
            roi: [145, 280, 210, 180, 320],
            conversions: [85, 120, 95, 110, 75],
          },
          marketShare: [
            { name: 'نشاطك', value: 25, color: '#29e45c' },
            { name: 'المنافس أ', value: 35, color: '#f97316' },
            { name: 'المنافس ب', value: 20, color: '#0ea5e9' },
            { name: 'آخرون', value: 20, color: '#c1c1cb' },
          ]
        };
        setAnalyticsData(mockData);
        setLoading(false);
      }, 1000);
    }
  }, [selectedBusinessId]);

  if (loading || !analyticsData) {
    return (
      <div className="w-full flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // إعداد بيانات الرسم البياني للأداء المالي
  const financialData = analyticsData.financialPerformance.months.map((month, index) => ({
    name: month,
    إيرادات: analyticsData.financialPerformance.revenue[index],
    مصروفات: analyticsData.financialPerformance.expenses[index],
    أرباح: analyticsData.financialPerformance.profits[index],
  }));

  // إعداد بيانات الرسم البياني لكفاءة التسويق
  const marketingData = analyticsData.marketingEfficiency.channels.map((channel, index) => ({
    name: channel,
    'ROI (%)': analyticsData.marketingEfficiency.roi[index],
    'التحويلات': analyticsData.marketingEfficiency.conversions[index],
  }));

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <TrendingUp className="h-5 w-5 text-primary" />
            <CardTitle>لوحة المعلومات التحليلية</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="financial" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="financial">الأداء المالي</TabsTrigger>
              <TabsTrigger value="marketing">كفاءة التسويق</TabsTrigger>
              <TabsTrigger value="market">حصة السوق</TabsTrigger>
            </TabsList>
            
            {/* محتوى التحليل المالي */}
            <TabsContent value="financial" className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">تحليل الإيرادات والمصروفات والأرباح</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={financialData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${value} ريال`} />
                    <Legend />
                    <Bar dataKey="إيرادات" fill="#29e45c" />
                    <Bar dataKey="مصروفات" fill="#f97316" />
                    <Bar dataKey="أرباح" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-4 border rounded-md bg-muted/10 space-y-2">
                  <p className="text-sm text-muted-foreground">متوسط الإيرادات الشهرية</p>
                  <p className="text-2xl font-bold">
                    {Math.round(analyticsData.financialPerformance.revenue.reduce((a, b) => a + b, 0) / 
                    analyticsData.financialPerformance.revenue.length).toLocaleString()} ريال
                  </p>
                </div>
                <div className="p-4 border rounded-md bg-muted/10 space-y-2">
                  <p className="text-sm text-muted-foreground">متوسط المصروفات الشهرية</p>
                  <p className="text-2xl font-bold">
                    {Math.round(analyticsData.financialPerformance.expenses.reduce((a, b) => a + b, 0) / 
                    analyticsData.financialPerformance.expenses.length).toLocaleString()} ريال
                  </p>
                </div>
                <div className="p-4 border rounded-md bg-muted/10 space-y-2">
                  <p className="text-sm text-muted-foreground">متوسط الأرباح الشهرية</p>
                  <p className="text-2xl font-bold">
                    {Math.round(analyticsData.financialPerformance.profits.reduce((a, b) => a + b, 0) / 
                    analyticsData.financialPerformance.profits.length).toLocaleString()} ريال
                  </p>
                </div>
              </div>
            </TabsContent>
            
            {/* محتوى تحليل كفاءة التسويق */}
            <TabsContent value="marketing" className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">تحليل كفاءة القنوات التسويقية</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={marketingData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="left" orientation="left" stroke="#29e45c" />
                    <YAxis yAxisId="right" orientation="right" stroke="#0ea5e9" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="ROI (%)" stroke="#29e45c" activeDot={{ r: 8 }} />
                    <Line yAxisId="right" type="monotone" dataKey="التحويلات" stroke="#0ea5e9" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 border rounded-md bg-muted/10 space-y-2">
                  <p className="text-sm text-muted-foreground">أفضل قناة من حيث العائد على الاستثمار</p>
                  <p className="text-2xl font-bold">
                    {analyticsData.marketingEfficiency.channels[
                      analyticsData.marketingEfficiency.roi.indexOf(Math.max(...analyticsData.marketingEfficiency.roi))
                    ]}
                  </p>
                  <p className="text-sm text-green-600">
                    {Math.max(...analyticsData.marketingEfficiency.roi)}% ROI
                  </p>
                </div>
                <div className="p-4 border rounded-md bg-muted/10 space-y-2">
                  <p className="text-sm text-muted-foreground">أفضل قناة من حيث التحويلات</p>
                  <p className="text-2xl font-bold">
                    {analyticsData.marketingEfficiency.channels[
                      analyticsData.marketingEfficiency.conversions.indexOf(Math.max(...analyticsData.marketingEfficiency.conversions))
                    ]}
                  </p>
                  <p className="text-sm text-blue-600">
                    {Math.max(...analyticsData.marketingEfficiency.conversions)} تحويل
                  </p>
                </div>
              </div>
            </TabsContent>
            
            {/* محتوى تحليل حصة السوق */}
            <TabsContent value="market" className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">تحليل الحصة السوقية</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analyticsData.marketShare}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {analyticsData.marketShare.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="p-4 border rounded-md bg-muted/10 mt-6">
                <h4 className="font-semibold mb-2">تحليل المنافسة</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  حصتك السوقية تبلغ {analyticsData.marketShare.find(item => item.name === 'نشاطك')?.value}% من إجمالي السوق، 
                  مقارنة بـ {analyticsData.marketShare.find(item => item.name === 'المنافس أ')?.value}% للمنافس الرئيسي.
                </p>
                <p className="text-sm">
                  <span className="font-medium">التوصية: </span>
                  التركيز على استراتيجيات زيادة الحصة السوقية وتقليل الفجوة مع المنافس الرئيسي.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      {/* مكون جديد للمؤشرات الرئيسية KPIs */}
      <KeyPerformanceIndicators />
    </div>
  );
};

// مكون المؤشرات الرئيسية للأداء
const KeyPerformanceIndicators: React.FC = () => {
  const indicators = [
    {
      name: "العائد على الاستثمار",
      value: 24.3,
      target: 30,
      icon: <TrendingUp className="h-5 w-5" />,
      progress: 24.3 / 30 * 100,
      suffix: "%"
    },
    {
      name: "الحصة السوقية",
      value: 25,
      target: 40,
      icon: <PieChartIcon className="h-5 w-5" />,
      progress: 25 / 40 * 100,
      suffix: "%"
    },
    {
      name: "تكلفة اكتساب العملاء",
      value: 150,
      target: 120, // هدف أقل أفضل
      icon: <Users className="h-5 w-5" />,
      progress: (1 - (150 - 120) / 120) * 100, // عكس النسبة لأن الأقل هو الأفضل
      suffix: " ريال"
    },
    {
      name: "معدل التحويل",
      value: 4.2,
      target: 5,
      icon: <BarChart2 className="h-5 w-5" />,
      progress: 4.2 / 5 * 100,
      suffix: "%"
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <BarChart2 className="h-5 w-5 text-primary" />
          <CardTitle>مؤشرات الأداء الرئيسية (KPIs)</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {indicators.map((indicator, index) => (
            <div key={index} className="p-4 border rounded-md bg-muted/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium flex items-center">
                  <span className="text-primary mr-2">{indicator.icon}</span>
                  {indicator.name}
                </h3>
                <span className={`text-sm font-semibold 
                  ${indicator.progress >= 80 ? 'text-green-600' : 
                    indicator.progress >= 60 ? 'text-yellow-600' : 
                    'text-red-600'}`}>
                  {indicator.value}{indicator.suffix} / {indicator.target}{indicator.suffix}
                </span>
              </div>
              <div className="w-full bg-muted/50 rounded-full h-2">
                <div
                  className={`h-2 rounded-full 
                    ${indicator.progress >= 80 ? 'bg-green-600' : 
                      indicator.progress >= 60 ? 'bg-yellow-600' : 
                      'bg-red-600'}`}
                  style={{ width: `${Math.min(100, Math.max(10, indicator.progress))}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsDashboard;
