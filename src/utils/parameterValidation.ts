import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

/**
 * Validates a specific field in the business parameters form
 * @param name Field name to validate
 * @param value Field value to validate
 * @returns Error message if validation fails, undefined otherwise
 */
export const validateField = (name: keyof BusinessParametersFormData, value: number): string | undefined => {
  switch (name) {
    case 'monthly_units':
      if (value < 0) return 'يجب أن يكون عدد الوحدات أكبر من أو يساوي صفر';
      break;
    case 'unit_direct_cost':
      if (value < 0) return 'يجب أن تكون تكلفة الوحدة أكبر من أو تساوي صفر';
      break;
    case 'monthly_fixed_cost':
      if (value < 0) return 'يجب أن تكون التكلفة الثابتة أكبر من أو تساوي صفر';
      break;
    case 'profit_margin_percentage':
      if (value < 0 || value > 100) return 'يجب أن تكون نسبة هامش الربح بين 0 و 100';
      break;
    case 'variable_cost_percentage':
      if (value < 0 || value > 100) return 'يجب أن تكون نسبة التكاليف المتغيرة بين 0 و 100';
      break;
    case 'initial_investment':
      if (value < 0) return 'يجب أن يكون الاستثمار الأولي أكبر من أو يساوي صفر';
      break;
    case 'tofu_percentage':
    case 'mofu_percentage':
    case 'bofu_percentage':
      if (value < 0 || value > 100) return 'يجب أن تكون النسبة بين 0 و 100';
      break;
  }
  
  return undefined;
};

/**
 * Validates the total percentage of marketing funnel
 * @param data Form data containing funnel percentages
 * @returns Error message if validation fails, undefined otherwise
 */
export const validateFunnelTotal = (data: BusinessParametersFormData): string | undefined => {
  const funnelTotal = data.tofu_percentage + data.mofu_percentage + data.bofu_percentage;
  if (Math.abs(funnelTotal - 100) > 0.01) { // استخدام تقريب للتعامل مع أخطاء الفاصلة العائمة
    return 'مجموع نسب القمع التسويقي يجب أن يكون 100%';
  }
  return undefined;
};

/**
 * Validates all fields in the business parameters form
 * @param formData Form data to validate
 * @returns Object containing validation errors for each field
 */
export const validateAllFields = (formData: BusinessParametersFormData): ValidationErrors => {
  const newErrors: ValidationErrors = {};
  let isValid = true;

  // التحقق من كل حقل على حدة
  (Object.keys(formData) as Array<keyof BusinessParametersFormData>).forEach((key) => {
    const error = validateField(key, formData[key]);
    if (error) {
      newErrors[key] = error;
      isValid = false;
    }
  });

  // التحقق من مجموع نسب القمع التسويقي
  const funnelError = validateFunnelTotal(formData);
  if (funnelError) {
    newErrors.funnelTotal = funnelError;
    isValid = false;
  }

  return newErrors;
};

/**
 * Checks if form data is valid
 * @param formData Form data to validate
 * @returns True if valid, false otherwise
 */
export const isFormDataValid = (formData: BusinessParametersFormData): boolean => {
  const errors = validateAllFields(formData);
  return Object.keys(errors).length === 0;
};

// Export all validation functions as a named object for better imports
export const validateBusinessParameters = {
  validateField,
  validateFunnelTotal,
  validateAllFields,
  isFormDataValid,
};
