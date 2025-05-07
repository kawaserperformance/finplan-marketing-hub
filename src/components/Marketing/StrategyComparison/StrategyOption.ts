
import { MarketingFormData } from '@/types/marketing';

export interface StrategyOption {
  id: string;
  name: string;
  color: string;
  description: string;
  budget: number;
  expectedRevenue: number;
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  advantages: string[];
  disadvantages: string[];
}

export const createComparisonStrategies = (currentStrategy: MarketingFormData): StrategyOption[] => {
  const currentBudget = currentStrategy.budget || 5000;
  const currentAdCostPercentage = currentStrategy.ad_cost_percentage || 20;

  // استراتيجية افتراضية للمقارنة (تعتمد على البيانات الحالية)
  const defaultStrategy: StrategyOption = {
    id: 'default',
    name: 'الاستراتيجية الحالية',
    color: '#29e45c',
    description: 'الاستراتيجية الحالية المعدة بناءً على معلومات النشاط',
    budget: currentBudget,
    expectedRevenue: currentAdCostPercentage > 0 ? (currentBudget * 100) / currentAdCostPercentage : 0,
    tofuPercentage: currentStrategy.tofu_percentage || 40,
    mofuPercentage: currentStrategy.mofu_percentage || 35,
    bofuPercentage: currentStrategy.bofu_percentage || 25,
    advantages: [
      'مخصصة لبيانات نشاطك التجاري الحقيقية',
      'تناسب احتياجات النشاط والسوق المستهدف',
      'متوازنة بين مراحل القمع التسويقي'
    ],
    disadvantages: [
      'قد تحتاج إلى تعديل بناءً على نتائج التنفيذ الفعلي'
    ]
  };

  // استراتيجية مكثفة (تخصيص ميزانية أعلى)
  const intensiveStrategy: StrategyOption = {
    id: 'intensive',
    name: 'استراتيجية مكثفة',
    color: '#03062f',
    description: 'استراتيجية بميزانية أعلى للنمو السريع والوصول إلى حصة سوقية أكبر',
    budget: currentBudget * 1.5,
    expectedRevenue: currentAdCostPercentage > 0 ? ((currentBudget * 1.5) * 100) / (currentAdCostPercentage - 2) : 0,
    tofuPercentage: 50,
    mofuPercentage: 30,
    bofuPercentage: 20,
    advantages: [
      'نمو سريع وزيادة الحصة السوقية',
      'تركيز أكبر على التوعية والوصول',
      'زيادة معدل التحويل بسبب الحجم الأكبر'
    ],
    disadvantages: [
      'تكلفة أولية مرتفعة',
      'مخاطرة أكبر في حالة الفشل',
      'تحتاج إلى تعديل مستمر لتحقيق العائد المطلوب'
    ]
  };

  // استراتيجية اقتصادية (تخصيص ميزانية أقل)
  const economicStrategy: StrategyOption = {
    id: 'economic',
    name: 'استراتيجية اقتصادية',
    color: '#ffde59',
    description: 'استراتيجية بميزانية أقل تركز على أعلى عائد استثمار',
    budget: currentBudget * 0.75,
    expectedRevenue: currentAdCostPercentage > 0 ? ((currentBudget * 0.75) * 100) / (currentAdCostPercentage + 1) : 0,
    tofuPercentage: 25,
    mofuPercentage: 35,
    bofuPercentage: 40,
    advantages: [
      'تكلفة أقل وعائد استثمار محتمل أعلى',
      'تركيز على العملاء ذوي الاهتمام الأعلى',
      'مخاطرة أقل ومناسبة للميزانيات المحدودة'
    ],
    disadvantages: [
      'نمو أبطأ وانتشار محدود',
      'قد تفوت فرص الوصول إلى شرائح جديدة',
      'حصة سوقية محتملة أقل'
    ]
  };

  return [defaultStrategy, intensiveStrategy, economicStrategy];
};
