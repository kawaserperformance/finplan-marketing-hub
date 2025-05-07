
import React, { useMemo, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import FeatureCards from '@/components/Dashboard/FeatureCards';
import AnalyticsOverviewCard from '@/components/Dashboard/AnalyticsOverviewCard';
import BusinessSection from '@/components/Dashboard/BusinessSection';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinesses } from '@/hooks/useBusinesses';
import { 
  CircleDollarSign, TrendingUp, Users, BarChart3, ChartPie, 
  ArrowRight, LucideIcon, ArrowUpRight, ArrowDownRight, LineChart,
  PieChart, Target, PercentIcon, Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isUp: boolean;
  };
  bgColor?: string;
}

const StatCard = ({ title, value, icon, trend, bgColor = "bg-primary/10" }: StatCardProps) => (
  <Card className="overflow-hidden transition-all duration-300 hover:shadow-md">
    <CardContent className="p-6">
      <div className="flex justify-between items-start">
        <div className={`${bgColor} p-2 rounded-full`}>
          {icon}
        </div>
        {trend && (
          <div className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1
            ${trend.isUp ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {trend.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {trend.value}
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
      </div>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const { user } = useAuth();
  const { businesses, loading } = useBusinesses();
  const [activeTab, setActiveTab] = useState("overview");
  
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
    { month: 'يوليو', إيرادات: 38000, مصروفات: 20000, أرباح: 18000 },
  ], []);

  // بيانات توزيع التكاليف
  const costDistributionData = useMemo(() => [
    { name: 'تكاليف التسويق', value: 35 },
    { name: 'الإيجار', value: 20 },
    { name: 'الرواتب', value: 30 },
    { name: 'المرافق', value: 10 },
    { name: 'أخرى', value: 5 },
  ], []);

  // بيانات إحصائية سريعة
  const quickStats = [
    { title: 'إجمالي الإيرادات', value: '157,000 ريال', icon: <CircleDollarSign className="h-5 w-5 text-primary" />, trend: { value: '12%', isUp: true } },
    { title: 'العملاء النشطين', value: '512', icon: <Users className="h-5 w-5 text-indigo-500" />, trend: { value: '8%', isUp: true }, bgColor: 'bg-indigo-500/10' },
    { title: 'معدل التحويل', value: '3.2%', icon: <TrendingUp className="h-5 w-5 text-amber-500" />, trend: { value: '0.5%', isUp: true }, bgColor: 'bg-amber-500/10' },
    { title: 'تكلفة الاكتساب', value: '180 ريال', icon: <BarChart3 className="h-5 w-5 text-rose-500" />, trend: { value: '5%', isUp: false }, bgColor: 'bg-rose-500/10' },
  ];

  // بطاقات المؤشرات الرئيسية
  const kpiCards = [
    { 
      title: 'نسبة الربحية', 
      value: '24.3%',
      description: 'متوسط نسبة الربحية للأعمال',
      icon: <PercentIcon className="h-6 w-6 text-purple-500" />,
      footer: "ارتفاع بنسبة 2.4% عن الشهر السابق",
      color: 'bg-purple-500/10',
      link: '/dashboard/financial'
    },
    { 
      title: 'نقطة التعادل', 
      value: '350 وحدة',
      description: 'متوسط نقطة التعادل الشهرية',
      icon: <TrendingUp className="h-6 w-6 text-green-500" />,
      footer: "انخفاض بمقدار 15 وحدة عن الشهر السابق",
      color: 'bg-green-500/10',
      link: '/dashboard/breakeven'
    },
    { 
      title: 'الحصة السوقية', 
      value: '12.8%',
      description: 'متوسط الحصة في السوق المستهدف',
      icon: <PieChart className="h-6 w-6 text-blue-500" />,
      footer: "ارتفاع بنسبة 1.2% عن الربع السابق",
      color: 'bg-blue-500/10',
      link: '/dashboard/market'
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in px-2 md:px-0">
      <DashboardHeader userName={userName} />
      
      <BusinessSection businessList={businesses} loading={loading} />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {quickStats.map((stat, index) => (
          <StatCard 
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            bgColor={stat.bgColor}
          />
        ))}
      </motion.div>
      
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
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {kpiCards.map((card, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-md transition-all duration-300">
            <CardHeader className={`pb-2 ${card.color}`}>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg font-bold">{card.title}</CardTitle>
                <div className="p-2 bg-white rounded-full shadow-sm">
                  {card.icon}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-3xl font-bold">{card.value}</p>
              <p className="text-sm text-muted-foreground mt-1 mb-4">{card.description}</p>
              <div className="text-xs text-muted-foreground">{card.footer}</div>
              <Button variant="link" className="px-0 mt-2 text-primary" asChild>
                <Link to={card.link}>عرض التفاصيل &larr;</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <FeatureCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-primary" />
              اتجاهات الأداء
            </CardTitle>
            <CardDescription>
              تحليل اتجاهات مؤشرات الأداء الرئيسية خلال الفترة الماضية
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <AnalyticsOverviewCard 
                title="" 
                data={overviewData}
                chartType="area"
              />
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-muted/20 p-4 rounded-lg">
                <div className="text-sm font-medium text-muted-foreground">معدل النمو</div>
                <div className="text-2xl font-bold mt-1">+15.2%</div>
              </div>
              <div className="bg-muted/20 p-4 rounded-lg">
                <div className="text-sm font-medium text-muted-foreground">متوسط الربح</div>
                <div className="text-2xl font-bold mt-1">10,500</div>
              </div>
              <div className="bg-muted/20 p-4 rounded-lg">
                <div className="text-sm font-medium text-muted-foreground">عائد الاستثمار</div>
                <div className="text-2xl font-bold mt-1">23.4%</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* الأدوات المساعدة */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              الأدوات المساعدة
            </CardTitle>
            <CardDescription>أدوات وتحليلات مفيدة لتحسين أداء نشاطك التجاري</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-gradient-to-br from-primary/5 to-transparent hover:shadow-sm transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full">
                  <ChartPie className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">محلل نقطة التعادل</h3>
                  <p className="text-sm text-muted-foreground mt-1">قم بتحليل نقطة التعادل وحساب التكاليف الثابتة والمتغيرة</p>
                  <Button asChild variant="link" className="px-0 mt-2 text-primary group">
                    <Link to="/dashboard/breakeven" className="flex items-center gap-1">
                      استخدام الأداة
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 border rounded-lg bg-gradient-to-br from-blue-500/5 to-transparent hover:shadow-sm transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-blue-500/20 p-2 rounded-full">
                  <BarChart3 className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-medium">مخطط ميزانية التسويق</h3>
                  <p className="text-sm text-muted-foreground mt-1">توزيع ميزانية التسويق على القنوات المختلفة بشكل فعال</p>
                  <Button asChild variant="link" className="px-0 mt-2 text-primary group">
                    <Link to="/dashboard/marketing" className="flex items-center gap-1">
                      استخدام الأداة
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 border rounded-lg bg-gradient-to-br from-purple-500/5 to-transparent hover:shadow-sm transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-purple-500/20 p-2 rounded-full">
                  <Target className="h-6 w-6 text-purple-500" />
                </div>
                <div>
                  <h3 className="font-medium">تحليل المنافسين</h3>
                  <p className="text-sm text-muted-foreground mt-1">قم بتحليل نقاط القوة والضعف للمنافسين في السوق</p>
                  <Button asChild variant="link" className="px-0 mt-2 text-primary group">
                    <Link to="/dashboard/tools" className="flex items-center gap-1">
                      استخدام الأداة
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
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
