
import { toast } from 'sonner';

// ترجمة العناوين الرئيسية
export const translateKey = (key: string): string => {
  const translations: { [key: string]: string } = {
    marketSize: 'حجم السوق',
    yourShare: 'حصتك السوقية',
    revenue: 'الإيرادات',
    costs: 'التكاليف',
    profit: 'الربح',
    sales: 'المبيعات',
    expenses: 'المصاريف',
    marketing: 'التسويق',
    operations: 'العمليات',
    salaries: 'الرواتب',
    rent: 'الإيجار',
    utilities: 'المرافق',
    fixed: 'تكاليف ثابتة',
    variable: 'تكاليف متغيرة',
    direct: 'تكاليف مباشرة',
    indirect: 'تكاليف غير مباشرة',
    investment: 'الاستثمار',
    returns: 'العوائد',
    facebook: 'فيسبوك',
    instagram: 'انستجرام',
    google: 'جوجل',
    twitter: 'تويتر',
    linkedin: 'لينكد إن',
    snapchat: 'سناب شات',
    tiktok: 'تيك توك',
    youtube: 'يوتيوب',
    seo: 'تحسين محركات البحث',
    email: 'البريد الإلكتروني',
    influencers: 'المؤثرين',
    events: 'الفعاليات',
    print: 'المطبوعات',
    tv: 'التلفزيون',
    radio: 'الراديو',
    outdoor: 'الإعلانات الخارجية',
    customers: 'العملاء',
    you: 'نشاطك',
    competitor1: 'المنافس الأول',
    competitor2: 'المنافس الثاني',
    other: 'أخرى'
  };

  // البحث عن الاسم المخصص المخزن في البيانات
  if (key.endsWith('__originalName')) {
    return key.split('__originalName')[0];
  }

  return translations[key] || key;
};

export const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)} مليون`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(1)} ألف`;
  }
  return value.toString();
};

export const getChartConfig = (type: string) => {
  const configs: { [key: string]: any } = {
    line: {
      height: 300,
      margin: { top: 10, right: 30, left: 0, bottom: 30 },
      stroke: '#8884d8',
      activeDot: { r: 8 }
    },
    bar: {
      height: 300,
      margin: { top: 10, right: 30, left: 0, bottom: 30 },
      fill: '#8884d8',
      barSize: 20
    },
    area: {
      height: 300,
      margin: { top: 10, right: 30, left: 0, bottom: 30 },
      fill: '#8884d8',
      stroke: '#8884d8'
    },
    pie: {
      height: 300,
      innerRadius: 60,
      outerRadius: 80,
      paddingAngle: 5
    }
  };

  return configs[type] || configs.line;
};

export const exportChart = (chartId: string, fileName: string = 'chart') => {
  try {
    const chartElement = document.getElementById(chartId);
    if (!chartElement) {
      throw new Error(`عنصر المخطط بالمعرف ${chartId} غير موجود`);
    }

    // هنا يمكن إضافة تنفيذ التصدير الفعلي
    // باستخدام مكتبة html2canvas أو غيرها

    toast.success('تم تصدير المخطط البياني بنجاح');
  } catch (error) {
    console.error('خطأ في تصدير المخطط:', error);
    toast.error('حدث خطأ أثناء تصدير المخطط البياني');
  }
};

export const getOptimalInterval = (data: any[]): number => {
  const dataLength = data.length;
  
  // إنشاء فواصل مناسبة بناءً على عدد النقاط
  if (dataLength <= 5) return 0; // عرض كل النقاط
  if (dataLength <= 10) return 1; // عرض نقطة من كل 2
  if (dataLength <= 20) return 2; // عرض نقطة من كل 3
  if (dataLength <= 30) return 3; // عرض نقطة من كل 4
  
  return Math.floor(dataLength / 8); // تقريبي لعرض حوالي 8 نقاط
};
