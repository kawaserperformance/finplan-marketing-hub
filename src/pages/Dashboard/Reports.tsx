
import React, { useState, useEffect } from 'react';
import { useBusinesses } from '@/hooks/useBusinesses';
import { 
  fetchFinancialReportData, 
  fetchMarketingReportData, 
  fetchMarketReportData, 
  ReportPeriod, 
  ReportType 
} from '@/services/marketingReports';
import EmptyBusinessState from '@/components/Reports/EmptyBusinessState';
import ReportSettings from '@/components/Reports/ReportSettings';
import ReportTabs from '@/components/Reports/ReportTabs';
import LoadingSpinner from '@/components/Reports/LoadingSpinner';

const Reports = () => {
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  const [loading, setLoading] = useState<boolean>(true);
  const [reportType, setReportType] = useState<ReportType>(ReportType.ADVANCED);
  const [reportPeriod, setReportPeriod] = useState<ReportPeriod>(ReportPeriod.MONTHLY);
  
  // بيانات التقارير
  const [cashFlowData, setCashFlowData] = useState<any[]>([]);
  const [marketShareData, setMarketShareData] = useState<any[]>([]);
  const [channelPerformanceData, setChannelPerformanceData] = useState<any[]>([]);
  
  // جلب البيانات عند تغيير النشاط التجاري أو فترة التقرير
  useEffect(() => {
    const fetchData = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        // جلب بيانات التدفق النقدي
        const cashFlowResult = await fetchFinancialReportData('cashflow', {
          businessId: selectedBusinessId,
          reportType: reportType,
          period: reportPeriod
        });
        setCashFlowData(cashFlowResult.data);
        
        // جلب بيانات الحصة السوقية
        const marketShareResult = await fetchMarketReportData('market-share', {
          businessId: selectedBusinessId,
          reportType: reportType,
          period: reportPeriod
        });
        setMarketShareData(marketShareResult.trends);
        
        // جلب بيانات أداء القنوات التسويقية
        const channelResult = await fetchMarketingReportData('channels', {
          businessId: selectedBusinessId,
          reportType: reportType,
          period: reportPeriod
        });
        setChannelPerformanceData(channelResult.data);
        
      } catch (error) {
        console.error('Error fetching report data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [selectedBusinessId, reportPeriod, reportType]);
  
  if (loadingBusinesses) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">التقارير والتحليلات</h1>
        <p className="text-muted-foreground mt-2">تقارير مالية وتسويقية متقدمة لنشاطك التجاري</p>
      </div>

      {businesses.length === 0 ? (
        <EmptyBusinessState />
      ) : (
        <>
          <ReportSettings 
            businesses={businesses}
            selectedBusinessId={selectedBusinessId}
            reportType={reportType}
            reportPeriod={reportPeriod}
            setSelectedBusinessId={setSelectedBusinessId}
            setReportType={setReportType}
            setReportPeriod={setReportPeriod}
          />
          
          {loading ? (
            <LoadingSpinner />
          ) : (
            <ReportTabs 
              businesses={businesses}
              selectedBusinessId={selectedBusinessId}
              cashFlowData={cashFlowData}
              marketShareData={marketShareData}
              channelPerformanceData={channelPerformanceData}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Reports;
