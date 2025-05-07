
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBusinesses } from '@/contexts/BusinessesContext';
import { useAuth } from '@/contexts/AuthContext';
import HeroSection from '@/components/Dashboard/HeroSection';
import StatCard from '@/components/Dashboard/StatCard';
import FeatureCard from '@/components/Dashboard/FeatureCard';
import AnalyticsOverviewCard from '@/components/Dashboard/AnalyticsOverviewCard';
import { 
  Activity, BarChart3, Target, Percent, 
  LineChart, PieChart, Users, BarChart2, 
  ClipboardList, FileBarChart, ChartArea, Plus
} from 'lucide-react';

const Dashboard = () => {
  const { businesses, loading } = useBusinesses();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalBusinesses: 0,
    completedAnalyses: 0,
    avgMarketShare: 0,
    avgROI: 0
  });

  // بيانات النظرة العامة للتحليلات (بيانات تجريبية)
  const overviewData = [
    { month: 'يناير', إيرادات: 18000, مصروفات: 12000, أرباح: 6000 },
    { month: 'فبراير', إيرادات: 22000, مصروفات: 14000, أرباح: 8000 },
    { month: 'مارس', إيرادات: 25000, مصروفات: 15000, أرباح: 10000 },
    { month: 'أبريل', إيرادات: 27000, مصروفات: 16000, أرباح: 11000 },
    { month: 'مايو', إيرادات: 30000, مصروفات: 17000, أرباح: 13000 },
    { month: 'يونيو', إيرادات: 35000, مصروفات: 19000, أرباح: 16000 },
  ];

  useEffect(() => {
    if (businesses.length > 0) {
      // في تطبيق حقيقي، هذه البيانات قد تأتي من API
      setStats({
        totalBusinesses: businesses.length,
        completedAnalyses: Math.floor(businesses.length * 0.7),
        avgMarketShare: 12.5,
        avgROI: 24.3
      });
    }
  }, [businesses]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <HeroSection user={user} />

      {businesses.length === 0 ? (
        <Card className="bg-gradient-to-br from-background to-muted/50 shadow-md border-muted">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">مرحباً بك في منصة تحليل الأعمال</CardTitle>
            <CardDescription className="text-lg">
              قم بإنشاء نشاط تجاري جديد للبدء في تحليل بياناتك
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="mb-4 text-muted-foreground text-center max-w-md">
              أضف نشاطك التجاري واحصل على تحليل دقيق للتكاليف، الإيرادات، والاستراتيجيات التسويقية المناسبة لك
            </div>
            <Button asChild size="lg" className="group mt-4 animate-pulse">
              <Link to="/dashboard/new-business" className="flex items-center gap-2">
                <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
                إنشاء نشاط تجاري جديد
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard 
              title="الأعمال التجارية" 
              value={stats.totalBusinesses.toString()} 
              description="إجمالي الأعمال التجارية" 
              icon={<Activity className="h-4 w-4" />} 
              trend={10} 
            />
            
            <StatCard 
              title="تحليلات مكتملة" 
              value={stats.completedAnalyses.toString()} 
              description="التحليلات المكتملة" 
              icon={<BarChart3 className="h-4 w-4" />} 
              trend={25} 
            />
            
            <StatCard 
              title="متوسط الحصة السوقية" 
              value={`${stats.avgMarketShare}%`} 
              description="متوسط الحصة السوقية" 
              icon={<Target className="h-4 w-4" />} 
              trend={5} 
            />
            
            <StatCard 
              title="متوسط العائد على الاستثمار" 
              value={`${stats.avgROI}%`} 
              description="متوسط العائد" 
              icon={<Percent className="h-4 w-4" />} 
              trend={15} 
            />
          </div>

          {/* إضافة مكون نظرة عامة على الأداء */}
          <div className="mb-6">
            <AnalyticsOverviewCard 
              title="نظرة عامة على الأداء"
              description="مؤشرات الأداء المالي على مدار الأشهر الستة الماضية"
              data={overviewData}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <FeatureCard
              title="تحليل التكاليف"
              description="تحليل تكاليف نشاطك التجاري وحساب نقطة التعادل"
              icon={<LineChart className="h-5 w-5" />}
              linkText="تحليل التكاليف"
              linkHref="/dashboard/financial"
            />
            
            <FeatureCard
              title="استراتيجية التسويق"
              description="تخطيط استراتيجية التسويق وتوزيع الميزانية"
              icon={<PieChart className="h-5 w-5" />}
              linkText="تخطيط التسويق"
              linkHref="/dashboard/marketing"
            />
            
            <FeatureCard
              title="معلومات السوق"
              description="تحليل السوق المستهدف والمنافسين والحصة السوقية"
              icon={<Users className="h-5 w-5" />}
              linkText="تحليل السوق"
              linkHref="/dashboard/market"
            />
            
            <FeatureCard
              title="المنتجات والخدمات"
              description="إدارة المنتجات والخدمات وتسعيرها وتكلفتها"
              icon={<BarChart2 className="h-5 w-5" />}
              linkText="المنتجات"
              linkHref="/dashboard/products"
            />
            
            <FeatureCard
              title="التحليلات المتقدمة"
              description="تحليلات متقدمة ومؤشرات الأداء الرئيسية للنشاط التجاري"
              icon={<ChartArea className="h-5 w-5" />}
              linkText="التحليلات"
              linkHref="/dashboard/analytics"
            />
            
            <FeatureCard
              title="التقارير والتحليلات"
              description="عرض وتصدير التقارير والتحليلات"
              icon={<FileBarChart className="h-5 w-5" />}
              linkText="التقارير"
              linkHref="/dashboard/reports"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
