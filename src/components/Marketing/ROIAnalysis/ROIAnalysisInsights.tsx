
import React from 'react';
import { Scan } from "lucide-react";

interface ROIAnalysisInsightsProps {
  monthlyROI: number;
  annualSummary: {
    annualROI: number;
  };
}

const ROIAnalysisInsights = ({ monthlyROI, annualSummary }: ROIAnalysisInsightsProps) => {
  return (
    <div className="mt-6 p-4 border rounded-md bg-muted/20">
      <h3 className="font-semibold flex items-center mb-3">
        <Scan className="h-4 w-4 ml-1 text-primary" />
        تحليل العائد على الاستثمار
      </h3>
      <ul className="space-y-2 text-sm">
        <li className="flex items-start">
          <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
          <span>
            {monthlyROI > 100 ? 
              <strong className="text-green-600">عائد استثمار ممتاز</strong> : 
              monthlyROI > 50 ? 
              <strong className="text-yellow-600">عائد استثمار جيد</strong> : 
              <strong className="text-red-600">عائد استثمار منخفض</strong>
            }
            : العائد الشهري على الاستثمار التسويقي هو <strong>{monthlyROI.toFixed(1)}%</strong>
          </span>
        </li>
        <li className="flex items-start">
          <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
          <span>
            كل ريال تستثمره في التسويق يعود عليك بـ <strong>{((monthlyROI / 100) + 1).toFixed(2)}</strong> ريال من الأرباح.
          </span>
        </li>
        <li className="flex items-start">
          <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
          <span>
            فترة استرداد الاستثمار التقديرية: <strong>{(100 / monthlyROI).toFixed(1)}</strong> شهر.
          </span>
        </li>
        <li className="flex items-start">
          <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
          <span>
            العائد السنوي التراكمي على الاستثمار: <strong>{annualSummary.annualROI.toFixed(1)}%</strong>
          </span>
        </li>
      </ul>
    </div>
  );
};

export default ROIAnalysisInsights;
