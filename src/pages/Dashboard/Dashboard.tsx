
import React from 'react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import FeatureCards from '@/components/Dashboard/FeatureCards';
import AnalyticsOverviewCard from '@/components/Dashboard/AnalyticsOverviewCard';
import BusinessSection from '@/components/Dashboard/BusinessSection';
import { useAuth } from '@/contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const userName = user?.email ? user.email.split('@')[0] : '';

  return (
    <div className="space-y-8 animate-fade-in">
      <DashboardHeader userName={userName} />
      
      <BusinessSection />
      
      <FeatureCards />
      
      <AnalyticsOverviewCard />
    </div>
  );
};

export default Dashboard;
