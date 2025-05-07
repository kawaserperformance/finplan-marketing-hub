
import React from "react";
import { FinancialReportsChart } from "@/components/Financial/FinancialReportsChart";

interface FinancialReportsTabProps {
  cashFlowData: any[];
}

const FinancialReportsTab: React.FC<FinancialReportsTabProps> = ({ cashFlowData }) => {
  // بيانات تجريبية للرسوم البيانية
  const financialData = [
    { name: "يناير", إيرادات: 120000, تكاليف: 90000, أرباح: 30000 },
    { name: "فبراير", إيرادات: 150000, تكاليف: 95000, أرباح: 55000 },
    { name: "مارس", إيرادات: 180000, تكاليف: 100000, أرباح: 80000 },
    { name: "أبريل", إيرادات: 200000, تكاليف: 110000, أرباح: 90000 },
    { name: "مايو", إيرادات: 220000, تكاليف: 115000, أرباح: 105000 },
    { name: "يونيو", إيرادات: 250000, تكاليف: 120000, أرباح: 130000 },
  ];
  
  // ألوان الرسوم البيانية
  const chartColors = ["#29e45c", "#03062f", "#ffde59", "#c1c1cb"];
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <FinancialReportsChart
        title="تقرير الإيرادات والتكاليف"
        description="تقرير مقارنة الإيرادات والتكاليف والأرباح الشهرية"
        data={financialData}
        type="bar"
        dataKeys={["إيرادات", "تكاليف", "أرباح"]}
        colors={chartColors}
        allowPeriodToggle={false}
      />
      
      <FinancialReportsChart
        title="تحليل المصاريف"
        description="توزيع المصاريف الرئيسية"
        data={[
          { name: "رواتب", قيمة: 50000 },
          { name: "إيجار", قيمة: 15000 },
          { name: "تسويق", قيمة: 25000 },
          { name: "مرافق", قيمة: 10000 },
          { name: "أخرى", قيمة: 15000 },
        ]}
        type="pie"
        dataKeys={["قيمة"]}
        colors={["#29e45c", "#03062f", "#ffde59", "#c60c0c", "#c1c1cb"]}
        allowPeriodToggle={false}
      />
      
      <FinancialReportsChart
        title="مؤشرات الأداء المالي"
        description="تقرير مقارنة المؤشرات المالية الرئيسية"
        data={[
          { name: "هامش الربح", قيمة: 22 },
          { name: "العائد على الاستثمار", قيمة: 18 },
          { name: "نسبة السيولة", قيمة: 25 },
          { name: "دوران المخزون", قيمة: 15 },
          { name: "معدل النمو", قيمة: 28 },
        ]}
        type="radar"
        dataKeys={["قيمة"]}
        colors={["#29e45c"]}
        allowPeriodToggle={false}
      />
      
      <FinancialReportsChart
        title="تطور الأرباح"
        description="تقرير نمو الأرباح الشهرية خلال العام"
        data={financialData}
        type="area"
        dataKeys={["أرباح"]}
        colors={["#29e45c"]}
        allowPeriodToggle={true}
      />
    </div>
  );
};

export default FinancialReportsTab;
