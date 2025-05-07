
import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinesses } from '@/hooks/useBusinesses';
import { CircleDollarSign, Users, TrendingUp, BarChart3, PercentIcon, PieChart } from 'lucide-react';

export const useDashboardData = () => {
  const { user } = useAuth();
  const { businesses, loading } = useBusinesses();
  
  // استخراج اسم المستخدم من البريد الإلكتروني
  const userName = useMemo(() => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }
    return user?.email ? user.email.split('@')[0] : '';
  }, [user?.email, user?.user_metadata]);

  // بيانات نموذجية للرسوم البيانية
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

  // بيانات الإحصائيات السريعة
  const quickStats = useMemo(() => {
    const defaultStats = [
      { 
        title: 'إجمالي الإيرادات', 
        value: '157,000 ريال', 
        icon: <CircleDollarSign className="h-5 w-5 text-primary" />, 
        trend: { value: '12%', isUp: true } 
      },
      { 
        title: 'العملاء النشطين', 
        value: '512', 
        icon: <Users className="h-5 w-5 text-indigo-500" />, 
        trend: { value: '8%', isUp: true }, 
        bgColor: 'bg-indigo-500/10' 
      },
      { 
        title: 'معدل التحويل', 
        value: '3.2%', 
        icon: <TrendingUp className="h-5 w-5 text-amber-500" />, 
        trend: { value: '0.5%', isUp: true }, 
        bgColor: 'bg-amber-500/10' 
      },
      { 
        title: 'تكلفة الاكتساب', 
        value: '180 ريال', 
        icon: <BarChart3 className="h-5 w-5 text-rose-500" />, 
        trend: { value: '5%', isUp: false }, 
        bgColor: 'bg-rose-500/10' 
      },
    ];

    // إضافة بيانات من النشاطات التجارية إذا كانت متوفرة
    if (businesses && businesses.length > 0) {
      return defaultStats;
    }

    return defaultStats;
  }, [businesses]);

  // بيانات بطاقات مؤشرات الأداء الرئيسية
  const kpiCards = useMemo(() => [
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
  ], []);

  return {
    userName,
    businesses,
    loading,
    overviewData,
    costDistributionData,
    quickStats,
    kpiCards
  };
};
