
import { BreakEvenData } from '@/types/breakEven';

/**
 * حساب نقطة التعادل (عدد الوحدات)
 */
export const calculateBreakEvenPoint = (breakEvenData: BreakEvenData): number => {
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
  const contributionMargin = calculateContributionMargin(breakEvenData);
  return contributionMargin / breakEvenData.unitPrice * 100;
};
