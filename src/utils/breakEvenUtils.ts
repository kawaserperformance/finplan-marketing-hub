
import { BreakEvenData } from '@/types/breakEven';
import { calculateContributionMargin } from './breakEvenCalculations';

/**
 * توليد بيانات الرسم البياني لنقطة التعادل
 * @param breakEvenPoint نقطة التعادل
 * @param fixedCosts التكاليف الثابتة
 * @param unitPrice سعر بيع الوحدة
 * @param unitVariableCost تكلفة الوحدة المتغيرة
 * @param monthlySales المبيعات الشهرية
 * @returns مصفوفة من البيانات لاستخدامها في الرسم البياني
 */
export const generateBreakEvenChartData = (
  breakEvenPoint: number,
  fixedCosts: number,
  unitPrice: number,
  unitVariableCost: number,
  monthlySales: number = 0
) => {
  const data = [];
  const maxUnits = Math.max(breakEvenPoint * 1.5, monthlySales * 1.2); // تحديد أقصى عدد من الوحدات للعرض
  const step = Math.max(1, Math.floor(maxUnits / 15)); // عدد النقاط في الرسم البياني
  
  for (let units = 0; units <= maxUnits; units += step) {
    const revenue = units * unitPrice;
    const variableCosts = units * unitVariableCost;
    const totalCost = fixedCosts + variableCosts;
    const profit = revenue - totalCost;
    
    data.push({
      units,
      revenue,
      costs: totalCost,
      variableCost: variableCosts,
      fixedCost: fixedCosts,
      profit: profit >= 0 ? profit : 0,
      loss: profit < 0 ? Math.abs(profit) : 0
    });
  }
  
  return data;
};

/**
 * توليد بيانات لتحليل الحساسية
 */
export const generateSensitivityAnalysisData = (
  breakEvenData: BreakEvenData,
  percentageChange: number
) => {
  const originalBEP = breakEvenPoint(breakEvenData);
  
  // حساب نقطة التعادل مع زيادة التكاليف الثابتة
  const fixedCostsIncData = {
    ...breakEvenData,
    fixedCosts: breakEvenData.fixedCosts * (1 + percentageChange/100)
  };
  const fixedCostsIncBEP = breakEvenPoint(fixedCostsIncData);
  
  // حساب نقطة التعادل مع انخفاض سعر البيع
  const unitPriceDecData = {
    ...breakEvenData,
    unitPrice: breakEvenData.unitPrice * (1 - percentageChange/100)
  };
  const unitPriceDecBEP = breakEvenPoint(unitPriceDecData);
  
  // حساب نقطة التعادل مع زيادة تكلفة الوحدة المتغيرة
  const unitCostIncData = {
    ...breakEvenData,
    unitVariableCost: breakEvenData.unitVariableCost * (1 + percentageChange/100)
  };
  const unitCostIncBEP = breakEvenPoint(unitCostIncData);

  return [
    {
      name: 'الحالي',
      bep: originalBEP,
      percentChange: 0
    },
    {
      name: 'زيادة التكاليف الثابتة',
      bep: fixedCostsIncBEP,
      percentChange: ((fixedCostsIncBEP - originalBEP) / originalBEP * 100).toFixed(1)
    },
    {
      name: 'انخفاض سعر البيع',
      bep: unitPriceDecBEP,
      percentChange: ((unitPriceDecBEP - originalBEP) / originalBEP * 100).toFixed(1)
    },
    {
      name: 'زيادة التكلفة المتغيرة',
      bep: unitCostIncBEP,
      percentChange: ((unitCostIncBEP - originalBEP) / originalBEP * 100).toFixed(1)
    }
  ];
};

/**
 * حساب نقطة التعادل
 */
const breakEvenPoint = (breakEvenData: BreakEvenData): number => {
  if (breakEvenData.unitPrice <= breakEvenData.unitVariableCost) {
    return 0;
  }
  
  const contributionMargin = calculateContributionMargin(breakEvenData);
  return Math.ceil(breakEvenData.fixedCosts / contributionMargin);
};
