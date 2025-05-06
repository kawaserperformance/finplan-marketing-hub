
import FinancialReportsChart from '@/components/Financial/FinancialReportsChart';

interface FinancialReportsTabProps {
  cashFlowData: any[];
}

export const FinancialReportsTab = ({ cashFlowData }: FinancialReportsTabProps) => {
  return (
    <>
      <FinancialReportsChart
        title="التدفق النقدي"
        description="تحليل الإيرادات والمصروفات والأرباح على مدار الفترة"
        data={cashFlowData}
        type="bar"
        dataKeys={['income', 'expenses', 'profit']}
        allowPeriodToggle={false}
      />
      
      <FinancialReportsChart
        title="مؤشرات الأداء الرئيسية (KPIs)"
        description="مقارنة مؤشرات الأداء الرئيسية مع الأهداف المحددة"
        data={[
          { name: 'العائد على الاستثمار', actual: 32, target: 35 },
          { name: 'هامش الربح', actual: 28, target: 30 },
          { name: 'نسبة المصروفات', actual: 45, target: 40 },
          { name: 'معدل النمو', actual: 12, target: 15 }
        ]}
        type="bar"
        dataKeys={['actual', 'target']}
        colors={['#29e45c', '#f97316']}
        yAxisLabel="النسبة المئوية (%)"
        allowPeriodToggle={false}
      />
    </>
  );
};
