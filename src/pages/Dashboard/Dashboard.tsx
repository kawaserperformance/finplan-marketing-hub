
import React from 'react';
import { motion } from 'framer-motion';

// Hooks
import { useDashboardData } from '@/hooks/useDashboardData';

// Components
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import BusinessSection from '@/components/Dashboard/BusinessSection';
import FeatureCards from '@/components/Dashboard/FeatureCards';
import StatCards from '@/components/Dashboard/StatCards';
import AnalyticsTabs from '@/components/Dashboard/AnalyticsTabs';
import KpiCards from '@/components/Dashboard/KpiCards';
import PerformanceAnalysis from '@/components/Dashboard/PerformanceAnalysis';
import ToolsSection from '@/components/Dashboard/ToolsSection';

const Dashboard = () => {
  const {
    userName,
    businesses,
    loading,
    overviewData,
    costDistributionData,
    quickStats,
    kpiCards
  } = useDashboardData();

  return (
    <div className="space-y-6 animate-fade-in px-2 md:px-0">
      <DashboardHeader userName={userName} />
      
      <BusinessSection businessList={businesses} loading={loading} />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <StatCards stats={quickStats} />
      </motion.div>
      
      <AnalyticsTabs 
        overviewData={overviewData} 
        costDistributionData={costDistributionData} 
      />
      
      <KpiCards cards={kpiCards} />
      
      <FeatureCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PerformanceAnalysis data={overviewData} />
        <ToolsSection />
      </div>
    </div>
  );
};

export default Dashboard;
