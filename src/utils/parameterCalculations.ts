
/**
 * Calculate selling price based on unit cost and profit margin
 * @param unitCost Direct cost per unit
 * @param profitMarginPercentage Target profit margin percentage
 * @returns Calculated selling price
 */
export const calculateSellingPrice = (unitCost: number, profitMarginPercentage: number): number => {
  // حساب سعر البيع بناءً على تكلفة الوحدة ونسبة هامش الربح
  if (profitMarginPercentage >= 100) {
    // في حالة نسبة ربح 100% أو أكثر، حساب خاص للسعر
    return unitCost * (1 + profitMarginPercentage / 100);
  } else if (profitMarginPercentage <= 0) {
    // في حالة عدم وجود ربح
    return unitCost;
  } else {
    // حساب سعر البيع باستخدام معادلة هامش الربح القياسية
    return unitCost / (1 - profitMarginPercentage / 100);
  }
};

/**
 * Calculate break-even point in units
 * @param fixedCost Monthly fixed costs
 * @param unitCost Direct cost per unit
 * @param profitMarginPercentage Target profit margin percentage
 * @param variableCostPercentage Variable costs percentage
 * @returns Break-even point in units
 */
export const calculateBreakEvenPoint = (
  fixedCost: number,
  unitCost: number,
  profitMarginPercentage: number,
  variableCostPercentage: number
): number => {
  // حساب سعر البيع
  const sellingPrice = calculateSellingPrice(unitCost, profitMarginPercentage);
  
  // حساب هامش المساهمة للوحدة
  const variableCost = sellingPrice * (variableCostPercentage / 100);
  const contributionMargin = sellingPrice - unitCost - variableCost;
  
  // تجنب القسمة على صفر
  if (contributionMargin <= 0) {
    return 0; // أو يمكن إرجاع قيمة عالية جدًا للإشارة إلى عدم وجود نقطة تعادل
  }
  
  // حساب نقطة التعادل
  return fixedCost / contributionMargin;
};

/**
 * Calculate monthly profit
 * @param monthlyUnits Monthly units sold
 * @param unitCost Direct cost per unit
 * @param fixedCost Monthly fixed costs
 * @param profitMarginPercentage Target profit margin percentage
 * @param variableCostPercentage Variable costs percentage
 * @returns Monthly profit
 */
export const calculateMonthlyProfit = (
  monthlyUnits: number,
  unitCost: number,
  fixedCost: number,
  profitMarginPercentage: number,
  variableCostPercentage: number
): number => {
  // حساب سعر البيع
  const sellingPrice = calculateSellingPrice(unitCost, profitMarginPercentage);
  
  // حساب إجمالي المبيعات
  const totalSales = sellingPrice * monthlyUnits;
  
  // حساب إجمالي التكاليف المتغيرة
  const totalVariableCosts = (variableCostPercentage / 100) * totalSales;
  
  // حساب إجمالي التكاليف المباشرة
  const totalDirectCosts = unitCost * monthlyUnits;
  
  // حساب الربح الشهري
  const profit = totalSales - totalDirectCosts - totalVariableCosts - fixedCost;
  
  return profit;
};

/**
 * Calculate investment return period in years
 * @param initialInvestment Initial investment amount
 * @param monthlyProfit Monthly profit
 * @returns Investment return period in years
 */
export const calculateInvestmentReturn = (initialInvestment: number, monthlyProfit: number): number => {
  // تجنب القسمة على صفر أو سالب
  if (monthlyProfit <= 0 || initialInvestment <= 0) {
    return 0;
  }
  
  // حساب فترة استرداد الاستثمار بالسنوات
  const yearlyProfit = monthlyProfit * 12;
  const years = initialInvestment / yearlyProfit;
  
  return years;
};

/**
 * Calculate ROI percentage
 * @param initialInvestment Initial investment amount
 * @param monthlyProfit Monthly profit
 * @returns ROI percentage
 */
export const calculateROI = (initialInvestment: number, monthlyProfit: number): number => {
  // تجنب القسمة على صفر
  if (initialInvestment <= 0) {
    return 0;
  }
  
  // حساب نسبة العائد على الاستثمار
  const yearlyProfit = monthlyProfit * 12;
  const roi = (yearlyProfit / initialInvestment) * 100;
  
  return roi;
};

/**
 * Calculate marketing budget allocation based on funnel percentages
 * @param totalBudget Total marketing budget
 * @param tofuPercentage Top of funnel percentage
 * @param mofuPercentage Middle of funnel percentage
 * @param bofuPercentage Bottom of funnel percentage
 * @returns Object containing budget allocations for each funnel stage
 */
export const calculateMarketingBudgetAllocation = (
  totalBudget: number,
  tofuPercentage: number,
  mofuPercentage: number,
  bofuPercentage: number
): { tofu: number; mofu: number; bofu: number } => {
  return {
    tofu: (totalBudget * tofuPercentage) / 100,
    mofu: (totalBudget * mofuPercentage) / 100,
    bofu: (totalBudget * bofuPercentage) / 100
  };
};
