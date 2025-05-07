
import { MarketingFormData } from '@/types/marketing';

export interface StrategyOption {
  id: string;
  name: string;
  data: MarketingFormData;
  description: string;
  budget: number;
  expectedRevenue: number;
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  advantages: string[];
  disadvantages: string[];
}

// حساب الإيرادات المتوقعة
export const calculateExpectedRevenue = (budget: number, adCostPercentage: number): number => {
  return adCostPercentage > 0 ? (budget * 100) / adCostPercentage : 0;
};

// حساب ROI التقديري (20% ربح من الإيرادات)
export const calculateEstimatedROI = (budget: number, adCostPercentage: number): number => {
  const revenue = calculateExpectedRevenue(budget, adCostPercentage);
  const profit = revenue * 0.2; // 20% هامش ربح تقديري
  return budget > 0 ? (profit / budget) * 100 : 0;
};

// إنشاء استراتيجيات مقارنة من الاستراتيجية الحالية
export const createComparisonStrategies = (currentStrategy: MarketingFormData): StrategyOption[] => {
  return [
    {
      id: 'default',
      name: 'الاستراتيجية الحالية',
      data: currentStrategy,
      description: 'استراتيجيتك الحالية بناءً على المعلومات التي أدخلتها',
      budget: currentStrategy.budget,
      expectedRevenue: calculateExpectedRevenue(currentStrategy.budget, currentStrategy.ad_cost_percentage),
      tofuPercentage: currentStrategy.tofu_percentage || 40,
      mofuPercentage: currentStrategy.mofu_percentage || 30,
      bofuPercentage: currentStrategy.bofu_percentage || 30,
      advantages: [
        'استراتيجية مألوفة لك',
        'تم تخصيصها بناءً على معرفتك بالسوق',
        'يمكنك تعديلها بسهولة وفق احتياجاتك'
      ],
      disadvantages: [
        'قد تحتاج إلى تحسين لزيادة العائد على الاستثمار',
        'قد لا تكون الأمثل لسوقك المستهدف',
        'قد تحتاج إلى تجربة توزيعات مختلفة للقمع التسويقي'
      ]
    },
    {
      id: 'aggressive',
      name: 'استراتيجية هجومية',
      data: {
        ...currentStrategy,
        budget: currentStrategy.budget * 1.5,
        ad_cost_percentage: Math.min(currentStrategy.ad_cost_percentage * 1.3, 30),
        tofu_percentage: 60,
        mofu_percentage: 20,
        bofu_percentage: 20,
      },
      description: 'استراتيجية توسعية تركز على زيادة الوعي بالعلامة التجارية وجذب عملاء جدد',
      budget: currentStrategy.budget * 1.5,
      expectedRevenue: calculateExpectedRevenue(
        currentStrategy.budget * 1.5, 
        Math.min(currentStrategy.ad_cost_percentage * 1.3, 30)
      ),
      tofuPercentage: 60,
      mofuPercentage: 20,
      bofuPercentage: 20,
      advantages: [
        'زيادة سريعة في الوعي بالعلامة التجارية',
        'نمو محتمل كبير في قاعدة العملاء',
        'فرصة للتفوق على المنافسين واكتساب حصة سوقية'
      ],
      disadvantages: [
        'مخاطرة مالية أعلى',
        'عائد على الاستثمار أقل في المدى القصير',
        'تحتاج إلى تدفق نقدي قوي لدعم الاستثمار الأولي'
      ]
    },
    {
      id: 'balanced',
      name: 'استراتيجية متوازنة',
      data: {
        ...currentStrategy,
        budget: currentStrategy.budget * 1.2,
        ad_cost_percentage: currentStrategy.ad_cost_percentage * 1.1,
        tofu_percentage: 40,
        mofu_percentage: 30,
        bofu_percentage: 30,
      },
      description: 'استراتيجية متوازنة تجمع بين جذب عملاء جدد والاحتفاظ بالعملاء الحاليين',
      budget: currentStrategy.budget * 1.2,
      expectedRevenue: calculateExpectedRevenue(
        currentStrategy.budget * 1.2, 
        currentStrategy.ad_cost_percentage * 1.1
      ),
      tofuPercentage: 40,
      mofuPercentage: 30,
      bofuPercentage: 30,
      advantages: [
        'توازن جيد بين النمو والاستقرار',
        'توزيع متوازن للموارد عبر القمع التسويقي',
        'مخاطرة معقولة مع إمكانية تحقيق عوائد جيدة'
      ],
      disadvantages: [
        'قد لا تحقق نمواً سريعاً كالاستراتيجية الهجومية',
        'قد تحتاج تعديلات مستمرة للحفاظ على التوازن',
        'قد تكون أقل فعالية في الأسواق شديدة التنافسية'
      ]
    },
    {
      id: 'conservative',
      name: 'استراتيجية متحفظة',
      data: {
        ...currentStrategy,
        budget: currentStrategy.budget * 0.8,
        ad_cost_percentage: Math.max(currentStrategy.ad_cost_percentage * 0.9, 5),
        tofu_percentage: 30,
        mofu_percentage: 30,
        bofu_percentage: 40,
      },
      description: 'استراتيجية تركز على تحسين معدل التحويل والاحتفاظ بالعملاء الحاليين',
      budget: currentStrategy.budget * 0.8,
      expectedRevenue: calculateExpectedRevenue(
        currentStrategy.budget * 0.8, 
        Math.max(currentStrategy.ad_cost_percentage * 0.9, 5)
      ),
      tofuPercentage: 30,
      mofuPercentage: 30,
      bofuPercentage: 40,
      advantages: [
        'تكاليف تسويقية أقل وعائد على الاستثمار أعلى',
        'تركيز أكبر على تحويل العملاء المهتمين بالفعل',
        'مخاطرة مالية منخفضة'
      ],
      disadvantages: [
        'معدل نمو أبطأ في قاعدة العملاء',
        'تأثير محدود على الوعي بالعلامة التجارية',
        'قد تؤدي إلى خسارة فرص وحصة سوقية للمنافسين'
      ]
    }
  ];
};
