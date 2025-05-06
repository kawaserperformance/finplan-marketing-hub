
import { useState, useEffect } from 'react';
import { fetchMarketReportData, ReportType, ReportPeriod } from '@/services/marketingReports';
import { toast } from 'sonner';

interface UseMarketTrendsProps {
  businessId: string;
}

export const useMarketTrends = ({ businessId }: UseMarketTrendsProps) => {
  const [marketTrendData, setMarketTrendData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Default fallback data
  const fallbackData = [
    { name: '2022', marketSize: 1000000, yourShare: 150000 },
    { name: '2023', marketSize: 1200000, yourShare: 240000 },
    { name: '2024', marketSize: 1500000, yourShare: 375000 },
    { name: '2025', marketSize: 1800000, yourShare: 540000 }
  ];

  useEffect(() => {
    const fetchTrendData = async () => {
      if (!businessId) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const result = await fetchMarketReportData('trends', {
          businessId,
          reportType: ReportType.BASIC,
          period: ReportPeriod.YEARLY
        });
        
        setMarketTrendData(result.trends || fallbackData);
      } catch (error) {
        console.error('خطأ في جلب بيانات اتجاهات السوق:', error);
        setError('حدث خطأ أثناء جلب بيانات السوق');
        // استخدام بيانات افتراضية في حالة الخطأ
        setMarketTrendData(fallbackData);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrendData();
  }, [businessId]);

  return {
    marketTrendData,
    isLoading,
    error
  };
};
