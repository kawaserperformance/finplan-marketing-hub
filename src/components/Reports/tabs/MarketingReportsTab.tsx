
import { FinancialReportsChart } from '@/components/Financial/FinancialReportsChart';

interface MarketingReportsTabProps {
  channelPerformanceData: any[];
}

export const MarketingReportsTab = ({ channelPerformanceData }: MarketingReportsTabProps) => {
  return (
    <>
      <FinancialReportsChart
        title="أداء القنوات التسويقية"
        description="مقارنة أداء القنوات التسويقية المختلفة"
        data={channelPerformanceData}
        type="bar"
        dataKeys={['value']}
        colors={['#0ea5e9']}
        allowPeriodToggle={false}
      />
      
      <FinancialReportsChart
        title="تحليل تكلفة اكتساب العملاء (CAC) والقيمة العمرية للعميل (LTV)"
        description="مقارنة تكلفة اكتساب العملاء مع القيمة العمرية لهم"
        data={[
          { name: 'وسائل التواصل', cac: 120, ltv: 450, ratio: 3.75 },
          { name: 'محركات البحث', cac: 200, ltv: 800, ratio: 4 },
          { name: 'الإعلانات المدفوعة', cac: 250, ltv: 950, ratio: 3.8 },
          { name: 'التسويق بالمحتوى', cac: 80, ltv: 600, ratio: 7.5 },
          { name: 'البريد الإلكتروني', cac: 30, ltv: 380, ratio: 12.67 }
        ]}
        type="line"
        dataKeys={['cac', 'ltv']}
        colors={['#f97316', '#29e45c']}
        yAxisLabel="القيمة (ريال)"
        allowPeriodToggle={false}
      />
    </>
  );
};

export default MarketingReportsTab;
