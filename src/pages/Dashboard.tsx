
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBusinesses } from '@/contexts/BusinessesContext';
import HeroSection from '@/components/Dashboard/HeroSection';
import StatCard from '@/components/Dashboard/StatCard';
import FeatureCard from '@/components/Dashboard/FeatureCard';
import { 
  Activity, BarChart3, Target, Percent, 
  LineChart, PieChart, Users, BarChart2, 
  ClipboardList, FileBarChart
} from 'lucide-react';

const Dashboard = () => {
  const { businesses, loading } = useBusinesses();
  const [stats, setStats] = useState({
    totalBusinesses: 0,
    completedAnalyses: 0,
    avgMarketShare: 0,
    avgROI: 0
  });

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
      <HeroSection />

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>مرحباً بك في منصة تحليل الأعمال</CardTitle>
            <CardDescription>
              قم بإنشاء نشاط تجاري جديد للبدء في تحليل بياناتك
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/dashboard/new-business">إنشاء نشاط تجاري</Link>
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
              title="معلمات النشاط"
              description="تعديل معلمات النشاط التجاري وحساباته"
              icon={<ClipboardList className="h-5 w-5" />}
              linkText="المعلمات"
              linkHref="/dashboard/parameters"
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
