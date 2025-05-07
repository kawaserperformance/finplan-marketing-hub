
import { BreakEvenData } from '@/types/breakEven';

/**
 * حساب نقطة التعادل (عدد الوحدات)
 */
export const calculateBreakEvenPoint = (breakEvenData: BreakEvenData): number => {
  // منع القسمة على صفر
  if (breakEvenData.unitPrice <= breakEvenData.unitVariableCost) {
    return 0;
  }
  
  return Math.ceil(
    breakEvenData.fixedCosts / (breakEvenData.unitPrice - breakEvenData.unitVariableCost)
  );
};

/**
 * حساب إيرادات نقطة التعادل
 */
export const calculateBreakEvenRevenue = (breakEvenData: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(breakEvenData);
  return breakEvenPoint * breakEvenData.unitPrice;
};

/**
 * حساب هامش المساهمة
 */
export const calculateContributionMargin = (breakEvenData: BreakEvenData): number => {
  return breakEvenData.unitPrice - breakEvenData.unitVariableCost;
};

/**
 * حساب نسبة هامش المساهمة
 */
export const calculateContributionMarginRatio = (breakEvenData: BreakEvenData): number => {
  // منع القسمة على صفر
  if (breakEvenData.unitPrice <= 0) {
    return 0;
  }
  
  const contributionMargin = calculateContributionMargin(breakEvenData);
  return contributionMargin / breakEvenData.unitPrice * 100;
};

/**
 * حساب معامل الأمان
 */
export const calculateSafetyMargin = (breakEvenData: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(breakEvenData);
  
  // منع القسمة على صفر
  if (breakEvenData.monthlySales <= 0 || breakEvenPoint <= 0) {
    return 0;
  }
  
  // إذا كانت المبيعات أقل من نقطة التعادل، فليس هناك هامش أمان
  if (breakEvenData.monthlySales <= breakEvenPoint) {
    return 0;
  }
  
  return (1 - (breakEvenPoint / breakEvenData.monthlySales)) * 100;
};

/**
 * حساب الربح عند مستوى المبيعات الحالي
 */
export const calculateCurrentProfit = (breakEvenData: BreakEvenData): number => {
  const totalRevenue = breakEvenData.monthlySales * breakEvenData.unitPrice;
  const totalVariableCosts = breakEvenData.monthlySales * breakEvenData.unitVariableCost;
  const totalCosts = breakEvenData.fixedCosts + totalVariableCosts;
  
  return totalRevenue - totalCosts;
};

/**
 * حساب نسبة التكاليف المتغيرة إلى إجمالي التكاليف
 */
export const calculateVariableCostRatio = (breakEvenData: BreakEvenData): number => {
  const totalVariableCosts = breakEvenData.monthlySales * breakEvenData.unitVariableCost;
  const totalCosts = breakEvenData.fixedCosts + totalVariableCosts;
  
  // منع القسمة على صفر
  if (totalCosts <= 0) {
    return 0;
  }
  
  return totalVariableCosts / totalCosts * 100;
};

/**
 * حساب نسبة التكاليف الثابتة إلى إجمالي التكاليف
 */
export const calculateFixedCostRatio = (breakEvenData: BreakEvenData): number => {
  const totalVariableCosts = breakEvenData.monthlySales * breakEvenData.unitVariableCost;
  const totalCosts = breakEvenData.fixedCosts + totalVariableCosts;
  
  // منع القسمة على صفر
  if (totalCosts <= 0) {
    return 0;
  }
  
  return breakEvenData.fixedCosts / totalCosts * 100;
};

/**
 * حساب الوحدات المطلوبة لتحقيق ربح معين
 */
export const calculateUnitsForTargetProfit = (breakEvenData: BreakEvenData, targetProfit: number): number => {
  // منع القسمة على صفر
  if (breakEvenData.unitPrice <= breakEvenData.unitVariableCost) {
    return 0;
  }
  
  const contributionMargin = calculateContributionMargin(breakEvenData);
  return Math.ceil((breakEvenData.fixedCosts + targetProfit) / contributionMargin);
};
