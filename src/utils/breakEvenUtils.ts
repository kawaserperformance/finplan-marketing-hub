
/**
 * توليد بيانات الرسم البياني لنقطة التعادل
 * @param breakEvenPoint نقطة التعادل
 * @param fixedCosts التكاليف الثابتة
 * @param unitPrice سعر بيع الوحدة
 * @param unitVariableCost تكلفة الوحدة المتغيرة
 * @returns مصفوفة من البيانات لاستخدامها في الرسم البياني
 */
export const generateBreakEvenChartData = (
  breakEvenPoint: number,
  fixedCosts: number,
  unitPrice: number,
  unitVariableCost: number
) => {
  const data = [];
  const maxUnits = breakEvenPoint * 2; // وحدات كافية لإظهار نقطة التعادل والربح
  const step = Math.max(1, Math.floor(maxUnits / 10)); // 10 نقاط على الأقل
  
  for (let units = 0; units <= maxUnits; units += step) {
    const revenue = units * unitPrice;
    const variableCosts = units * unitVariableCost;
    const totalCost = fixedCosts + variableCosts;
    const profit = revenue - totalCost;
    
    data.push({
      units,
      revenue,
      costs: totalCost,
      profit: profit > 0 ? profit : 0
    });
  }
  
  return data;
};

/**
 * حساب نقطة التعادل
 * @param fixedCosts التكاليف الثابتة
 * @param unitPrice سعر بيع الوحدة
 * @param unitVariableCost تكلفة الوحدة المتغيرة
 * @returns نقطة التعادل بالوحدات
 */
export const calculateBreakEvenPoint = (
  fixedCosts: number,
  unitPrice: number,
  unitVariableCost: number
): number => {
  if (unitPrice <= unitVariableCost) {
    return 0; // لا يمكن الوصول لنقطة التعادل إذا كان سعر البيع أقل من أو يساوي التكلفة المتغيرة
  }
  
  const contributionMargin = unitPrice - unitVariableCost;
  return Math.ceil(fixedCosts / contributionMargin);
};

/**
 * حساب الإيرادات عند نقطة التعادل
 * @param breakEvenPoint نقطة التعادل بالوحدات
 * @param unitPrice سعر بيع الوحدة
 * @returns الإيرادات عند نقطة التعادل
 */
export const calculateBreakEvenRevenue = (
  breakEvenPoint: number, 
  unitPrice: number
): number => {
  return breakEvenPoint * unitPrice;
};

/**
 * حساب هامش المساهمة
 * @param unitPrice سعر بيع الوحدة
 * @param unitVariableCost تكلفة الوحدة المتغيرة
 * @returns هامش المساهمة للوحدة
 */
export const calculateContributionMargin = (
  unitPrice: number,
  unitVariableCost: number
): number => {
  return unitPrice - unitVariableCost;
};

/**
 * حساب نسبة هامش المساهمة
 * @param contributionMargin هامش المساهمة للوحدة
 * @param unitPrice سعر بيع الوحدة
 * @returns نسبة هامش المساهمة كنسبة مئوية
 */
export const calculateContributionMarginRatio = (
  contributionMargin: number,
  unitPrice: number
): number => {
  if (unitPrice <= 0) {
    return 0;
  }
  
  return (contributionMargin / unitPrice) * 100;
};
