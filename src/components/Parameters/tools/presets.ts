
import { BusinessParametersFormData } from "@/hooks/useBusinessParametersForm";

export interface ParameterPreset {
  name: string;
  description: string;
  params: Partial<BusinessParametersFormData>;
}

/**
 * Basic parameter presets for business fundamentals
 */
export const basicPresets: ParameterPreset[] = [
  {
    name: "مبتدئ - هامش ربح منخفض",
    description: "نموذج عمل بهامش ربح منخفض وحجم مبيعات مرتفع",
    params: {
      profit_margin_percentage: 15,
      variable_cost_percentage: 5,
      monthly_units: 500
    }
  },
  {
    name: "متوسط - متوازن",
    description: "توازن بين هامش الربح وحجم المبيعات",
    params: {
      profit_margin_percentage: 30,
      variable_cost_percentage: 10,
      monthly_units: 250
    }
  },
  {
    name: "متقدم - هامش ربح مرتفع",
    description: "نموذج عمل بهامش ربح مرتفع وحجم مبيعات منخفض",
    params: {
      profit_margin_percentage: 50,
      variable_cost_percentage: 15,
      monthly_units: 100
    }
  }
];

/**
 * Marketing funnel distribution presets
 */
export const marketingPresets: ParameterPreset[] = [
  {
    name: "عمل جديد - بناء الوعي",
    description: "تركيز على بناء الوعي بالعلامة التجارية",
    params: {
      tofu_percentage: 60,
      mofu_percentage: 30,
      bofu_percentage: 10
    }
  },
  {
    name: "عمل متوسط - تنمية العلاقات",
    description: "تركيز على تنمية العلاقات مع العملاء المحتملين",
    params: {
      tofu_percentage: 30,
      mofu_percentage: 50,
      bofu_percentage: 20
    }
  },
  {
    name: "عمل ناضج - تحويل العملاء",
    description: "تركيز على تحويل العملاء المحتملين إلى عملاء فعليين",
    params: {
      tofu_percentage: 20,
      mofu_percentage: 30,
      bofu_percentage: 50
    }
  }
];

/**
 * Apply a business growth simulation to form data
 * @param formData Current business parameters
 * @param activeTab Current active tab (basic or marketing)
 * @returns Updated form data with growth simulation applied
 */
export const applyGrowthSimulation = (
  formData: BusinessParametersFormData,
  activeTab: string
): BusinessParametersFormData => {
  if (activeTab === "basic") {
    return {
      ...formData,
      monthly_units: Math.round(formData.monthly_units * 1.2), // 20% growth in units sold
      unit_direct_cost: Math.round(formData.unit_direct_cost * 0.9), // 10% reduction in costs due to scale
      profit_margin_percentage: Math.min(50, formData.profit_margin_percentage + 5) // 5% increase in margin
    };
  } else {
    // For marketing, shift focus more towards bottom of funnel as business matures
    return {
      ...formData,
      tofu_percentage: Math.max(20, formData.tofu_percentage - 10),
      mofu_percentage: formData.mofu_percentage,
      bofu_percentage: Math.min(60, formData.bofu_percentage + 10)
    };
  }
};

/**
 * Reset form data to default values based on active tab
 * @param formData Current form data
 * @param activeTab Current active tab
 * @returns Form data with reset values for the active tab
 */
export const getResetValues = (
  formData: BusinessParametersFormData,
  activeTab: string
): BusinessParametersFormData => {
  if (activeTab === "basic") {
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
    return {
      ...formData,
      tofu_percentage: 40,
      mofu_percentage: 30,
      bofu_percentage: 30,
    };
  }
};
