
import React from 'react';
import { Info } from "lucide-react";

export const EmptyAnalysisState = () => {
  return (
    <div className="flex flex-col items-center justify-center h-48 text-center">
      <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
      <p className="text-muted-foreground mb-4">أدخل معلمات التكلفة والربحية لعرض التحليلات الحسابية</p>
    </div>
  );
};
