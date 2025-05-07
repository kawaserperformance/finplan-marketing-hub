
import { BreakEvenData } from '@/types/breakEven';
import { calculateContributionMargin, calculateBreakEvenPoint } from '@/types/breakEven';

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
  const fixedCosts = breakEvenData.fixed_costs || breakEvenData.fixedCosts || 0;
  const unitPrice = breakEvenData.unit_price || breakEvenData.unitPrice || 0;
  const unitVariableCost = breakEvenData.unit_variable_cost || breakEvenData.unitVariableCost || 0;
  
  const originalBEP = calculateBreakEvenPoint(breakEvenData);
  
  // حساب نقطة التعادل مع زيادة التكاليف الثابتة
  const fixedCostsIncData = {
    ...breakEvenData,
    fixed_costs: fixedCosts * (1 + percentageChange/100),
    fixedCosts: fixedCosts * (1 + percentageChange/100)
  };
  const fixedCostsIncBEP = calculateBreakEvenPoint(fixedCostsIncData);
  
  // حساب نقطة التعادل مع انخفاض سعر البيع
  const unitPriceDecData = {
    ...breakEvenData,
    unit_price: unitPrice * (1 - percentageChange/100),
    unitPrice: unitPrice * (1 - percentageChange/100)
  };
  const unitPriceDecBEP = calculateBreakEvenPoint(unitPriceDecData);
  
  // حساب نقطة التعادل مع زيادة تكلفة الوحدة المتغيرة
  const unitCostIncData = {
    ...breakEvenData,
    unit_variable_cost: unitVariableCost * (1 + percentageChange/100),
    unitVariableCost: unitVariableCost * (1 + percentageChange/100)
  };
  const unitCostIncBEP = calculateBreakEvenPoint(unitCostIncData);

  // Calculate percentage changes as numbers, not strings
  const fixedCostsPercentChange = originalBEP > 0 ? 
    ((fixedCostsIncBEP - originalBEP) / originalBEP * 100) : 0;
    
  const unitPricePercentChange = originalBEP > 0 ? 
    ((unitPriceDecBEP - originalBEP) / originalBEP * 100) : 0;
    
  const unitCostPercentChange = originalBEP > 0 ? 
    ((unitCostIncBEP - originalBEP) / originalBEP * 100) : 0;

  return [
    {
      name: 'الحالي',
      bep: originalBEP,
      percentChange: 0
    },
    {
      name: 'زيادة التكاليف الثابتة',
      bep: fixedCostsIncBEP,
      percentChange: Number(fixedCostsPercentChange.toFixed(1))
    },
    {
      name: 'انخفاض سعر البيع',
      bep: unitPriceDecBEP,
      percentChange: Number(unitPricePercentChange.toFixed(1))
    },
    {
      name: 'زيادة التكلفة المتغيرة',
      bep: unitCostIncBEP,
      percentChange: Number(unitCostPercentChange.toFixed(1))
    }
  ];
};
