
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

// التحقق من صحة حقل واحد
export const validateField = (field: string, value: number): string | undefined => {
  switch (field) {
    case 'monthly_units':
      if (value < 0) return 'يجب أن يكون الرقم موجبًا';
      break;
    case 'unit_direct_cost':
      if (value < 0) return 'يجب أن تكون التكلفة موجبة';
      break;
    case 'monthly_fixed_cost':
      if (value < 0) return 'يجب أن تكون التكلفة موجبة';
      break;
    case 'profit_margin_percentage':
      if (value < 0) return 'يجب أن تكون النسبة موجبة';
      if (value > 100) return 'يجب أن تكون النسبة بين 0 و 100';
      break;
    case 'variable_cost_percentage':
      if (value < 0) return 'يجب أن تكون النسبة موجبة';
      if (value > 100) return 'يجب أن تكون النسبة بين 0 و 100';
      break;
    case 'initial_investment':
      if (value < 0) return 'يجب أن يكون الاستثمار موجبًا';
      break;
    case 'tofu_percentage':
    case 'mofu_percentage':
    case 'bofu_percentage':
      if (value < 0) return 'يجب أن تكون النسبة موجبة';
      if (value > 100) return 'يجب أن تكون النسبة بين 0 و 100';
      break;
  }
  return undefined;
};

// التحقق من مجموع نسب القمع التسويقي
export const validateFunnelTotal = (formData: BusinessParametersFormData): string | undefined => {
  const total = formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage;
  if (total !== 100) {
    return `مجموع نسب القمع التسويقي يجب أن يكون 100% (المجموع الحالي: ${total}%)`;
  }
  return undefined;
};

// التحقق من صحة جميع الحقول
export const validateAllFields = (formData: BusinessParametersFormData): ValidationErrors => {
  const errors: ValidationErrors = {};
  
  // تحقق من كل حقل
  Object.entries(formData).forEach(([field, value]) => {
    const error = validateField(field as keyof BusinessParametersFormData, value as number);
    if (error) {
      errors[field as keyof BusinessParametersFormData] = error;
    }
  });
  
  // تحقق من مجموع نسب القمع التسويقي
  const funnelError = validateFunnelTotal(formData);
  if (funnelError) {
    errors.funnelTotal = funnelError;
  }
  
  return errors;
};

// ملخص وظائف التحقق (للتصدير كوظيفة واحدة)
export const validateBusinessParameters = {
  validateField,
  validateFunnelTotal,
  validateAllFields
};

export default validateBusinessParameters;
