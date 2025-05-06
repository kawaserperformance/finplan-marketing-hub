
import { MarketingFormData } from '@/types/marketing';

export interface StrategyOption {
  id: string;
  name: string;
  data: MarketingFormData;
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
      }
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
      }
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
      }
    }
  ];
};
