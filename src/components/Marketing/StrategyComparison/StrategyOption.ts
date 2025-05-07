
import { MarketingFormData } from '@/types/marketing';

export interface StrategyOption {
  id: string;
  name: string;
  description: string;
  budget: number;
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  adCostPercentage: number;
  expectedRevenue: number;
  estimatedROI: number;
  advantages: string[];
  disadvantages: string[];
}

export const createComparisonStrategies = (currentStrategy: MarketingFormData): StrategyOption[] => {
  // الإستراتيجية الحالية
  const currentBudget = currentStrategy.budget || 0;
  const currentAdCostPercentage = currentStrategy.ad_cost_percentage || 0;
  
  // إستراتيجية الحالية
  const defaultStrategy: StrategyOption = {
    id: 'default',
    name: 'الإستراتيجية الحالية',
    description: 'الإستراتيجية التي تم تكوينها من قبل المستخدم',
    budget: currentBudget,
    tofuPercentage: currentStrategy.tofu_percentage || 30,
    mofuPercentage: currentStrategy.mofu_percentage || 40,
    bofuPercentage: currentStrategy.bofu_percentage || 30,
    adCostPercentage: currentAdCostPercentage,
    expectedRevenue: calculateExpectedRevenue(currentBudget, currentAdCostPercentage),
    estimatedROI: calculateEstimatedROI(currentBudget, currentAdCostPercentage),
    advantages: [
      'مخصصة حسب احتياجاتك الفريدة',
      'تستند إلى معرفتك بالسوق',
      'يمكن تعديلها بسهولة حسب النتائج'
    ],
    disadvantages: [
      'قد لا تكون مثالية من الناحية الرياضية',
      'قد تحتاج إلى تعديلات بناءً على النتائج الفعلية'
    ]
  };
  
  // إستراتيجية موازنة
  const balancedStrategy: StrategyOption = {
    id: 'balanced',
    name: 'إستراتيجية متوازنة',
    description: 'توازن بين مراحل القمع التسويقي مع زيادة طفيفة في المرحلة المتوسطة',
    budget: currentBudget,
    tofuPercentage: 30,
    mofuPercentage: 40,
    bofuPercentage: 30,
    adCostPercentage: Math.min(15, currentAdCostPercentage + 3),
    expectedRevenue: calculateExpectedRevenue(currentBudget, Math.min(15, currentAdCostPercentage + 3)),
    estimatedROI: calculateEstimatedROI(currentBudget, Math.min(15, currentAdCostPercentage + 3)),
    advantages: [
      'توازن جيد بين جميع مراحل القمع التسويقي',
      'تركيز متوازن على الوعي والتحويل',
      'مناسبة لمعظم الأعمال التجارية'
    ],
    disadvantages: [
      'قد لا تكون مثالية للأعمال الجديدة تماماً',
      'قد تحتاج إلى تعديلات حسب طبيعة المنتج/الخدمة'
    ]
  };
  
  // إستراتيجية النمو
  const growthStrategy: StrategyOption = {
    id: 'growth',
    name: 'إستراتيجية النمو',
    description: 'تركيز أكبر على أعلى القمع لزيادة الوعي بالعلامة التجارية واكتساب عملاء جدد',
    budget: Math.round(currentBudget * 1.3),
    tofuPercentage: 50,
    mofuPercentage: 30,
    bofuPercentage: 20,
    adCostPercentage: Math.min(20, currentAdCostPercentage + 5),
    expectedRevenue: calculateExpectedRevenue(Math.round(currentBudget * 1.3), Math.min(20, currentAdCostPercentage + 5)),
    estimatedROI: calculateEstimatedROI(Math.round(currentBudget * 1.3), Math.min(20, currentAdCostPercentage + 5)),
    advantages: [
      'تركيز كبير على زيادة الوعي والنمو',
      'مناسبة للشركات الناشئة أو الدخول لأسواق جديدة',
      'تبني قاعدة عملاء أكبر على المدى الطويل'
    ],
    disadvantages: [
      'تكلفة أعلى مع عائد أبطأ على المدى القصير',
      'تتطلب صبراً وتحملاً لفترة أطول قبل تحقيق النتائج'
    ]
  };
  
  // إستراتيجية التحويل
  const conversionStrategy: StrategyOption = {
    id: 'conversion',
    name: 'إستراتيجية التحويل',
    description: 'تركيز أكبر على أسفل القمع لزيادة معدلات التحويل وتحسين العائد على الاستثمار',
    budget: currentBudget,
    tofuPercentage: 20,
    mofuPercentage: 30,
    bofuPercentage: 50,
    adCostPercentage: currentAdCostPercentage,
    expectedRevenue: calculateExpectedRevenue(currentBudget, currentAdCostPercentage) * 1.1, // افتراض تحسن بنسبة 10٪
    estimatedROI: calculateEstimatedROI(currentBudget, currentAdCostPercentage) * 1.2, // افتراض تحسن بنسبة 20٪
    advantages: [
      'تحسين معدلات التحويل للعملاء المحتملين',
      'تركيز على العملاء ذوي الاهتمام المسبق',
      'عائد على الاستثمار أسرع على المدى القصير'
    ],
    disadvantages: [
      'محدودية النمو على المدى الطويل',
      'اعتماد على حجم الجمهور المستهدف الحالي'
    ]
  };
  
  return [defaultStrategy, balancedStrategy, growthStrategy, conversionStrategy];
};

export const calculateExpectedRevenue = (budget: number, adCostPercentage: number): number => {
  // حساب الإيرادات المتوقعة
  if (adCostPercentage <= 0) return 0;
  return (budget * 100) / adCostPercentage;
};

export const calculateEstimatedROI = (budget: number, adCostPercentage: number): number => {
  // حساب العائد على الاستثمار المتوقع
  const revenue = calculateExpectedRevenue(budget, adCostPercentage);
  if (budget <= 0) return 0;
  return ((revenue - budget) / budget) * 100;
};
