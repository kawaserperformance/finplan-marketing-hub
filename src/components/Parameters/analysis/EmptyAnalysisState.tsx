
import React from "react";
import { PieChart } from "lucide-react";

export const EmptyAnalysisState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
      <div className="h-16 w-16 rounded-full bg-muted/40 flex items-center justify-center">
        <PieChart className="h-8 w-8 text-muted-foreground" />
      </div>
      <div>
        <h3 className="text-lg font-medium">لا توجد بيانات كافية للتحليل</h3>
        <p className="text-sm text-muted-foreground mt-1">
          قم بإدخال معلومات التكلفة ونسبة هامش الربح لعرض التحليلات
        </p>
      </div>
    </div>
  );
};

export default EmptyAnalysisState;
