
import { useState, useEffect, useCallback } from 'react';
import { fetchMarketReportData, ReportType, ReportPeriod } from '@/services/marketingReports';
import { toast } from 'sonner';
import { MarketTrendData } from '@/components/Market/MarketTrends/types';

interface UseMarketTrendsProps {
  businessId: string;
}

interface MarketTrendsResult {
  marketTrendData: MarketTrendData[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  lastUpdated: Date | null;
}

export const useMarketTrends = ({ businessId }: UseMarketTrendsProps): MarketTrendsResult => {
  const [marketTrendData, setMarketTrendData] = useState<MarketTrendData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // بيانات افتراضية في حالة عدم وجود بيانات فعلية
  const fallbackData: MarketTrendData[] = [
    { name: '2022', marketSize: 1000000, yourShare: 150000 },
    { name: '2023', marketSize: 1200000, yourShare: 240000 },
    { name: '2024', marketSize: 1500000, yourShare: 375000 },
    { name: '2025', marketSize: 1800000, yourShare: 540000 }
  ];

  // تحسين وظيفة جلب البيانات باستخدام useCallback
  const fetchTrendData = useCallback(async () => {
    if (!businessId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await fetchMarketReportData('trends', {
        businessId,
        reportType: ReportType.BASIC,
        period: ReportPeriod.YEARLY
      });
      
      if (result?.trends && Array.isArray(result.trends)) {
        setMarketTrendData(result.trends);
        toast.success('تم تحديث بيانات اتجاهات السوق بنجاح');
      } else {
        console.warn('استخدام بيانات افتراضية لأن البيانات المستلمة غير صالحة');
        setMarketTrendData(fallbackData);
      }
      
      setLastUpdated(new Date());
    } catch (error: any) {
      console.error('خطأ في جلب بيانات اتجاهات السوق:', error);
      setError('حدث خطأ أثناء جلب بيانات السوق');
      // استخدام بيانات افتراضية في حالة الخطأ
      setMarketTrendData(fallbackData);
      // إظهار إشعار للمستخدم
      toast.error('تعذر جلب بيانات اتجاهات السوق، يتم عرض بيانات تقريبية');
    } finally {
      setIsLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    if (businessId) {
      fetchTrendData();
    }
  }, [businessId, fetchTrendData]);

  return {
    marketTrendData,
    isLoading,
    error,
    refetch: fetchTrendData,
    lastUpdated
  };
};
