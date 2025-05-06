
/**
 * Utility functions for business parameter calculations
 */

/**
 * Calculate the selling price based on direct cost and profit margin
 */
export const calculateSellingPrice = (unitDirectCost: number, profitMarginPercentage: number): number => {
  if (unitDirectCost === 0 || profitMarginPercentage === 0) {
    return 0;
  }
  
  // سعر البيع = التكلفة المباشرة / (1 - نسبة هامش الربح)
  return unitDirectCost / (1 - (profitMarginPercentage / 100));
};

/**
 * Calculate break-even point in units
 */
export const calculateBreakEvenPoint = (
  monthlyFixedCost: number,
  unitDirectCost: number,
  profitMarginPercentage: number,
  variableCostPercentage: number
): number => {
  if (monthlyFixedCost === 0) return 0;
  
  const sellingPrice = calculateSellingPrice(unitDirectCost, profitMarginPercentage);
  if (sellingPrice === 0) return 0;
  
  // نقطة التعادل بالوحدات = التكاليف الثابتة / (سعر البيع - التكلفة المتغيرة)
  const variableCost = unitDirectCost + (sellingPrice * variableCostPercentage / 100);
  return monthlyFixedCost / (sellingPrice - variableCost);
};

/**
 * Calculate monthly profit
 */
export const calculateMonthlyProfit = (
  monthlyUnits: number,
  unitDirectCost: number,
  monthlyFixedCost: number,
  profitMarginPercentage: number,
  variableCostPercentage: number
): number => {
  const sellingPrice = calculateSellingPrice(unitDirectCost, profitMarginPercentage);
  const variableCost = unitDirectCost + (sellingPrice * variableCostPercentage / 100);
  
  // الربح الشهري = (سعر البيع - التكلفة المتغيرة) * عدد الوحدات - التكاليف الثابتة
  return ((sellingPrice - variableCost) * monthlyUnits) - monthlyFixedCost;
};

/**
 * Calculate investment return period in years
 */
export const calculateInvestmentReturn = (
  initialInvestment: number,
  monthlyProfit: number
): number => {
  if (initialInvestment === 0) return 0;
  
  const annualProfit = monthlyProfit * 12;
  if (annualProfit <= 0) return 0;
  
  // فترة استرداد الاستثمار = قيمة الاستثمار الأولي / الربح السنوي
  return initialInvestment / annualProfit;
};
