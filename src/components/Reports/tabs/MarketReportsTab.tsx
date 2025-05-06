
import FinancialReportsChart from '@/components/Financial/FinancialReportsChart';

interface MarketReportsTabProps {
  marketShareData: any[];
}

export const MarketReportsTab = ({ marketShareData }: MarketReportsTabProps) => {
  return (
    <>
      <FinancialReportsChart
        title="تطور الحصة السوقية"
        description="نمو الحصة السوقية مقارنة بحجم السوق الكلي"
        data={marketShareData}
        type="area"
        dataKeys={['marketSize', 'yourShare']}
        colors={['#0ea5e9', '#29e45c']}
        allowPeriodToggle={false}
      />
      
      <FinancialReportsChart
        title="تحليل المنافسين"
        description="مقارنة مع المنافسين الرئيسيين في السوق"
        data={[
          { name: 'السعر', you: 7, competitor1: 8, competitor2: 6 },
          { name: 'الجودة', you: 8, competitor1: 9, competitor2: 7 },
          { name: 'خدمة العملاء', you: 9, competitor1: 7, competitor2: 8 },
          { name: 'الحصة السوقية', you: 25, competitor1: 35, competitor2: 20 },
          { name: 'الوعي بالعلامة', you: 6, competitor1: 9, competitor2: 7 }
        ]}
        type="bar"
        dataKeys={['you', 'competitor1', 'competitor2']}
        colors={['#29e45c', '#f97316', '#0ea5e9']}
        yAxisLabel="التقييم (من 10)"
        allowPeriodToggle={false}
      />
    </>
  );
};
