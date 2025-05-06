
import React from 'react';
import BudgetInfoItem from './BudgetInfoItem';

interface BudgetDerivedInfoProps {
  budget: number;
  adCostPercentage: number;
}

const BudgetDerivedInfo = ({ budget, adCostPercentage }: BudgetDerivedInfoProps) => {
  return (
    <div className="p-4 border rounded-md bg-muted/20 mt-4">
      <h3 className="font-semibold mb-2">المعلومات المشتقة</h3>
      <div className="space-y-2">
        <BudgetInfoItem 
          label="إجمالي ميزانية التسويق السنوية:" 
          value={`${(budget * 12).toLocaleString()} ريال`} 
        />
        <BudgetInfoItem 
          label="متوسط ميزانية التسويق اليومية:" 
          value={`${(budget / 30).toFixed(2)} ريال`} 
        />
        {adCostPercentage > 0 && (
          <BudgetInfoItem 
            label="الإيرادات المتوقعة (بناءً على نسبة تكاليف الإعلان):" 
            value={`${adCostPercentage > 0
              ? ((budget * 100) / adCostPercentage).toLocaleString()
              : "غير محدد"} ريال`} 
          />
        )}
      </div>
    </div>
  );
};

export default BudgetDerivedInfo;
