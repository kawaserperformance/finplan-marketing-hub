
import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import FeatureCards from '@/components/Dashboard/FeatureCards';
import AnalyticsOverviewCard from '@/components/Dashboard/AnalyticsOverviewCard';
import BusinessSection from '@/components/Dashboard/BusinessSection';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinesses } from '@/hooks/useBusinesses';
import { CircleDollarSign, TrendingUp, Users, BarChart3, ChartPie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const { businesses, loading } = useBusinesses();
  
  // استخدام useMemo لاستخراج اسم المستخدم لتجنب إعادة الحساب عند إعادة الرندر
  const userName = useMemo(() => {
    return user?.email ? user.email.split('@')[0] : '';
  }, [user?.email]);

  // بيانات النظرة العامة للتحليلات (بيانات تجريبية)
  const overviewData = useMemo(() => [
    { month: 'يناير', إيرادات: 18000, مصروفات: 12000, أرباح: 6000 },
    { month: 'فبراير', إيرادات: 22000, مصروفات: 14000, أرباح: 8000 },
    { month: 'مارس', إيرادات: 25000, مصروفات: 15000, أرباح: 10000 },
    { month: 'أبريل', إيرادات: 27000, مصروفات: 16000, أرباح: 11000 },
    { month: 'مايو', إيرادات: 30000, مصروفات: 17000, أرباح: 13000 },
    { month: 'يونيو', إيرادات: 35000, مصروفات: 19000, أرباح: 16000 },
  ], []);

  // بيانات إحصائية سريعة
  const quickStats = [
    { title: 'إجمالي الإيرادات', value: '157,000 ريال', icon: <CircleDollarSign className="h-5 w-5 text-primary" />, percentage: '+12%', trend: 'up' },
    { title: 'العملاء النشطين', value: '512', icon: <Users className="h-5 w-5 text-indigo-500" />, percentage: '+8%', trend: 'up' },
    { title: 'معدل التحويل', value: '3.2%', icon: <TrendingUp className="h-5 w-5 text-amber-500" />, percentage: '+0.5%', trend: 'up' },
    { title: 'تكلفة الاكتساب', value: '180 ريال', icon: <BarChart3 className="h-5 w-5 text-rose-500" />, percentage: '-5%', trend: 'down' },
  ];

  return (
    <div className="space-y-6 animate-fade-in px-2 md:px-0">
      <DashboardHeader userName={userName} />
      
      <BusinessSection businessList={businesses} loading={loading} />
      
      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <div className="bg-primary/10 p-2 rounded-full">
                  {stat.icon}
                </div>
                <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                  stat.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {stat.percentage}
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <FeatureCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* تحليل البيانات */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>نظرة عامة على الأداء</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsOverviewCard 
              title="" 
              data={overviewData}
            />
          </CardContent>
        </Card>
        
        {/* الأدوات المساعدة */}
        <Card>
          <CardHeader>
            <CardTitle>الأدوات المساعدة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/30">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full">
                  <ChartPie className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">محلل المنافسين</h3>
                  <p className="text-sm text-muted-foreground mt-1">قم بتحليل نقاط القوة والضعف للمنافسين في السوق</p>
                  <Button asChild variant="link" className="px-0 mt-2 text-primary">
                    <Link to="/dashboard/tools">استخدم الأداة &larr;</Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 border rounded-lg bg-muted/30">
              <div className="flex items-start gap-4">
                <div className="bg-blue-500/20 p-2 rounded-full">
                  <BarChart3 className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-medium">مخطط ميزانية التسويق</h3>
                  <p className="text-sm text-muted-foreground mt-1">توزيع ميزانية التسويق على القنوات المختلفة بشكل فعال</p>
                  <Button asChild variant="link" className="px-0 mt-2 text-primary">
                    <Link to="/dashboard/tools">استخدم الأداة &larr;</Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
