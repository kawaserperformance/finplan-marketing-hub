
import React from 'react';

interface CompetitorInfoProps {
  marketData?: any;
  className?: string;
}

const CompetitorInfo = ({ marketData, className }: CompetitorInfoProps) => {
  if (!marketData?.competitors) return null;
  
  return (
    <div className={`mt-6 p-4 border rounded-md bg-blue-50 ${className || ''}`}>
      <h3 className="font-semibold mb-2">استراتيجيات المنافسين</h3>
      <p className="text-sm text-gray-600 mb-2">
        المنافسين الرئيسيين: {marketData.competitors}
      </p>
      <p className="text-sm">
        قد تحتاج إلى تعديل استراتيجيات القنوات التسويقية بناءً على تحركات المنافسين في السوق.
      </p>
    </div>
  );
};

export default CompetitorInfo;
