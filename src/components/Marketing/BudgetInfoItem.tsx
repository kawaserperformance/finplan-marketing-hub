
import React from 'react';

interface BudgetInfoItemProps {
  label: string;
  value: string;
}

const BudgetInfoItem = ({ label, value }: BudgetInfoItemProps) => {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
};

export default BudgetInfoItem;
