
import { useState, useEffect, Suspense, lazy } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';

// استيراد المكونات بشكل كسول للتحميل عند الطلب
const BusinessSection = lazy(() => import('@/components/Dashboard/BusinessSection'));
const FeatureCards = lazy(() => import('@/components/Dashboard/FeatureCards'));

interface BusinessInfo {
  id: string;
  name: string;
  description: string | null;
  legal_structure: string | null;
  establishment_date: string | null;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [businessList, setBusinessList] = useState<BusinessInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        setLoading(true);
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('*')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinessList(data || []);
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  return (
    <div className="space-y-8">
      <DashboardHeader userName={user?.user_metadata?.name} />
      
      <Suspense fallback={<LoadingSpinner size="medium" className="my-8" />}>
        <BusinessSection businessList={businessList} loading={loading} />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner size="medium" />}>
        <FeatureCards />
      </Suspense>
    </div>
  );
};

export default Dashboard;
