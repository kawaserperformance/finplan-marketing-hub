
import { useMemo, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinesses } from '@/hooks/useBusinesses';
import { CircleDollarSign, Users, TrendingUp, BarChart3, PercentIcon, PieChart } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency } from '@/utils/currencyUtils';

export const useDashboardData = () => {
  const { user } = useAuth();
  const { businesses, loading: businessesLoading } = useBusinesses();
  const { currency, currencySymbol } = useCurrency();
  
  const [loading, setLoading] = useState(true);
  const [overviewData, setOverviewData] = useState([]);
  const [costDistributionData, setCostDistributionData] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeCustomers: 0,
    conversionRate: 0,
    acquisitionCost: 0,
  });
  const [performanceMetrics, setPerformanceMetrics] = useState({
    profitability: 0,
    breakEvenPoint: 0,
    marketShare: 0,
  });

  // استخراج اسم المستخدم من البريد الإلكتروني
  const userName = useMemo(() => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }
    return user?.email ? user.email.split('@')[0] : '';
  }, [user?.email, user?.user_metadata]);

  // جلب بيانات النظرة العامة للأداء
  useEffect(() => {
    const fetchOverviewData = async () => {
      if (!businesses || businesses.length === 0) {
        setLoading(false);
        return;
      }

      try {
        // استخدام ID أحدث نشاط تجاري
        const businessId = businesses[0].id;
        
        // جلب بيانات المعاملات الشهرية من قاعدة البيانات
        // ملاحظة: هنا نستخدم بيانات وهمية مؤقتًا حتى إنشاء جدول المعاملات الشهرية
        const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو'];
        const generatedData = months.map((month, index) => {
          const revenue = 18000 + index * 3000 + Math.floor(Math.random() * 2000);
          const expenses = 12000 + index * 1000 + Math.floor(Math.random() * 1500);
          return {
            month,
            إيرادات: revenue,
            مصروفات: expenses,
            أرباح: revenue - expenses
          };
        });
        
        setOverviewData(generatedData);
        
        // جلب بيانات معلمات النشاط التجاري
        const { data: parametersData, error: parametersError } = await supabase
          .from('business_parameters')
          .select('*')
          .eq('business_id', businessId)
          .single();
          
        if (parametersError) {
          console.error('خطأ في جلب معلمات النشاط:', parametersError);
        } else if (parametersData) {
          // حساب نقطة التعادل من المعلمات
          const unitPrice = parametersData.unit_direct_cost * (1 + (parametersData.profit_margin_percentage || 0) / 100);
          const breakEvenUnits = parametersData.monthly_fixed_cost / (unitPrice - parametersData.unit_direct_cost);
          
          setPerformanceMetrics(prev => ({
            ...prev,
            breakEvenPoint: Math.round(breakEvenUnits),
            profitability: parametersData.profit_margin_percentage || 0
          }));
          
          // توزيع التكاليف
          const distributionData = [
            { name: 'تكاليف التسويق', value: 35 },
            { name: 'الإيجار', value: 20 },
            { name: 'الرواتب', value: 30 },
            { name: 'المرافق', value: 10 },
            { name: 'أخرى', value: 5 },
          ];
          setCostDistributionData(distributionData);
        }
        
        // جلب بيانات السوق
        const { data: marketData, error: marketError } = await supabase
          .from('market_info')
          .select('*')
          .eq('business_id', businessId)
          .single();
          
        if (marketError) {
          console.error('خطأ في جلب بيانات السوق:', marketError);
        } else if (marketData) {
          setPerformanceMetrics(prev => ({
            ...prev,
            marketShare: marketData.market_share || 0
          }));
        }
        
        // بيانات الإحصائيات السريعة (يمكن استبدالها بجلب بيانات حقيقية من قاعدة البيانات)
        setStats({
          totalRevenue: 157000,
          activeCustomers: 512,
          conversionRate: 3.2,
          acquisitionCost: 180,
        });
        
      } catch (error) {
        console.error('خطأ في جلب البيانات:', error);
        toast.error('حدث خطأ أثناء جلب بيانات لوحة المعلومات');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOverviewData();
  }, [businesses]);

  // بيانات الإحصائيات السريعة
  const quickStats = useMemo(() => {
    return [
      { 
        title: 'إجمالي الإيرادات', 
        value: formatCurrency(stats.totalRevenue, currency), 
        icon: <CircleDollarSign className="h-5 w-5 text-primary" />, 
        trend: { value: '12%', isUp: true } 
      },
      { 
        title: 'العملاء النشطين', 
        value: stats.activeCustomers.toString(), 
        icon: <Users className="h-5 w-5 text-indigo-500" />, 
        trend: { value: '8%', isUp: true }, 
        bgColor: 'bg-indigo-500/10' 
      },
      { 
        title: 'معدل التحويل', 
        value: `${stats.conversionRate}%`, 
        icon: <TrendingUp className="h-5 w-5 text-amber-500" />, 
        trend: { value: '0.5%', isUp: true }, 
        bgColor: 'bg-amber-500/10' 
      },
      { 
        title: 'تكلفة الاكتساب', 
        value: formatCurrency(stats.acquisitionCost, currency), 
        icon: <BarChart3 className="h-5 w-5 text-rose-500" />, 
        trend: { value: '5%', isUp: false }, 
        bgColor: 'bg-rose-500/10' 
      },
    ];
  }, [stats, currency]);

  // بيانات بطاقات مؤشرات الأداء الرئيسية
  const kpiCards = useMemo(() => [
    { 
      title: 'نسبة الربحية', 
      value: `${performanceMetrics.profitability.toFixed(1)}%`,
      description: 'متوسط نسبة الربحية للأعمال',
      icon: <PercentIcon className="h-6 w-6 text-purple-500" />,
      footer: "ارتفاع بنسبة 2.4% عن الشهر السابق",
      color: 'bg-purple-500/10',
      link: '/dashboard/financial'
    },
    { 
      title: 'نقطة التعادل', 
      value: `${performanceMetrics.breakEvenPoint} وحدة`,
      description: 'متوسط نقطة التعادل الشهرية',
      icon: <TrendingUp className="h-6 w-6 text-green-500" />,
      footer: "انخفاض بمقدار 15 وحدة عن الشهر السابق",
      color: 'bg-green-500/10',
      link: '/dashboard/breakeven'
    },
    { 
      title: 'الحصة السوقية', 
      value: `${performanceMetrics.marketShare.toFixed(1)}%`,
      description: 'متوسط الحصة في السوق المستهدف',
      icon: <PieChart className="h-6 w-6 text-blue-500" />,
      footer: "ارتفاع بنسبة 1.2% عن الربع السابق",
      color: 'bg-blue-500/10',
      link: '/dashboard/market'
    },
  ], [performanceMetrics]);

  return {
    userName,
    businesses,
    loading: loading || businessesLoading,
    overviewData,
    costDistributionData,
    quickStats,
    kpiCards,
    currency,
    currencySymbol
  };
};
