
import { BusinessParametersFormData } from "@/hooks/useBusinessParametersForm";

export interface ParameterPreset {
  name: string;
  description: string;
  params: Partial<BusinessParametersFormData>;
}

// أمثلة جاهزة للمعلمات الأساسية
export const basicPresets: ParameterPreset[] = [
  {
    name: 'مشروع تجاري صغير',
    description: 'نموذج لمشروع تجاري صغير بتكاليف منخفضة',
    params: {
      monthly_units: 100,
      unit_direct_cost: 50,
      monthly_fixed_cost: 5000,
      profit_margin_percentage: 30,
      variable_cost_percentage: 15,
      initial_investment: 30000,
    }
  },
  {
    name: 'مشروع متوسط',
    description: 'نموذج لمشروع متوسط الحجم',
    params: {
      monthly_units: 500,
      unit_direct_cost: 80,
      monthly_fixed_cost: 20000,
      profit_margin_percentage: 40,
      variable_cost_percentage: 20,
      initial_investment: 100000,
    }
  },
  {
    name: 'مشروع كبير',
    description: 'نموذج لمشروع كبير بهامش ربح عالي',
    params: {
      monthly_units: 1000,
      unit_direct_cost: 120,
      monthly_fixed_cost: 50000,
      profit_margin_percentage: 50,
      variable_cost_percentage: 25,
      initial_investment: 300000,
    }
  }
];

// أمثلة جاهزة لمعلمات التسويق
export const marketingPresets: ParameterPreset[] = [
  {
    name: 'نموذج متوازن',
    description: 'توزيع متوازن للقمع التسويقي',
    params: {
      tofu_percentage: 40,
      mofu_percentage: 30,
      bofu_percentage: 30,
    }
  },
  {
    name: 'نموذج الوعي بالعلامة التجارية',
    description: 'تركيز على الوعي بالعلامة التجارية',
    params: {
      tofu_percentage: 60,
      mofu_percentage: 25,
      bofu_percentage: 15,
    }
  },
  {
    name: 'نموذج المبيعات الفوري',
    description: 'تركيز على التحويلات والمبيعات',
    params: {
      tofu_percentage: 25,
      mofu_percentage: 25,
      bofu_percentage: 50,
    }
  }
];

/**
 * تطبيق سيناريو نمو على البيانات
 */
export const applyGrowthSimulation = (formData: BusinessParametersFormData, activeTab: string): BusinessParametersFormData => {
  if (activeTab === 'basic') {
    return {
      ...formData,
      monthly_units: formData.monthly_units * 1.5,
      monthly_fixed_cost: formData.monthly_fixed_cost * 1.2,
      profit_margin_percentage: Math.min(formData.profit_margin_percentage * 1.1, 70),
    };
  } else {
    // Marketing tab simulation
    return {
      ...formData,
      tofu_percentage: 50,
      mofu_percentage: 30,
      bofu_percentage: 20,
    };
  }
};

/**
 * إعادة تعيين المعلمات إلى القيم الافتراضية
 */
export const getResetValues = (formData: BusinessParametersFormData, activeTab: string): BusinessParametersFormData => {
  if (activeTab === 'basic') {
    return {
      ...formData,
      monthly_units: 0,
      unit_direct_cost: 0,
      monthly_fixed_cost: 0,
      profit_margin_percentage: 0,
      variable_cost_percentage: 0,
      initial_investment: 0,
    };
  } else {
    // Marketing tab reset
    return {
      ...formData,
      tofu_percentage: 40,
      mofu_percentage: 30,
      bofu_percentage: 30,
    };
  }
};
