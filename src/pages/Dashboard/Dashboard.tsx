
import React from 'react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import FeatureCards from '@/components/Dashboard/FeatureCards';
import AnalyticsOverviewCard from '@/components/Dashboard/AnalyticsOverviewCard';
import BusinessSection from '@/components/Dashboard/BusinessSection';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinesses } from '@/hooks/useBusinesses';

const Dashboard = () => {
  const { user } = useAuth();
  const { businesses, loading } = useBusinesses();
  const userName = user?.email ? user.email.split('@')[0] : '';

  // بيانات النظرة العامة للتحليلات (بيانات تجريبية)
  const overviewData = [
    { month: 'يناير', إيرادات: 18000, مصروفات: 12000, أرباح: 6000 },
    { month: 'فبراير', إيرادات: 22000, مصروفات: 14000, أرباح: 8000 },
    { month: 'مارس', إيرادات: 25000, مصروفات: 15000, أرباح: 10000 },
    { month: 'أبريل', إيرادات: 27000, مصروفات: 16000, أرباح: 11000 },
    { month: 'مايو', إيرادات: 30000, مصروفات: 17000, أرباح: 13000 },
    { month: 'يونيو', إيرادات: 35000, مصروفات: 19000, أرباح: 16000 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <DashboardHeader userName={userName} />
      
      {/* Pass businesses directly as it now matches the expected type */}
      <BusinessSection businessList={businesses} loading={loading} />
      
      <FeatureCards />
      
      <AnalyticsOverviewCard 
        title="نظرة عامة على الأداء" 
        data={overviewData}
      />
    </div>
  );
};

export default Dashboard;
