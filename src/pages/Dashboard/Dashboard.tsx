
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Plus } from 'lucide-react';

// Hooks
import { useDashboardData } from '@/hooks/useDashboardData';

// Components
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import BusinessSection from '@/components/Dashboard/BusinessSection';
import FeatureCards from '@/components/Dashboard/FeatureCards';
import StatCards from '@/components/Dashboard/StatCards';
import AnalyticsTabs from '@/components/Dashboard/AnalyticsTabs';
import KpiCards from '@/components/Dashboard/KpiCards';
import PerformanceAnalysis from '@/components/Dashboard/PerformanceAnalysis';
import ToolsSection from '@/components/Dashboard/ToolsSection';
import { TooltipProvider } from '@/components/ui/tooltip';

const Dashboard = () => {
  const { user } = useAuth();
  const {
    userName,
    businesses,
    loading,
    overviewData,
    costDistributionData,
    quickStats,
    kpiCards
  } = useDashboardData();

  // عرض حالة التحميل
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // إذا لم يكن هناك أي نشاط تجاري، اعرض شاشة إضافة نشاط جديد
  if (businesses?.length === 0) {
    return (
      <div className="space-y-6 animate-fade-in px-2 md:px-0">
        <DashboardHeader userName={userName} />
        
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
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-6 animate-fade-in px-2 md:px-0 w-full">
        <DashboardHeader userName={userName} />
        
        <BusinessSection businessList={businesses} loading={false} />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatCards stats={quickStats} />
        </motion.div>
        
        <AnalyticsTabs 
          overviewData={overviewData} 
          costDistributionData={costDistributionData} 
        />
        
        <KpiCards cards={kpiCards} />
        
        <FeatureCards />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <PerformanceAnalysis data={overviewData} />
          <ToolsSection />
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Dashboard;
