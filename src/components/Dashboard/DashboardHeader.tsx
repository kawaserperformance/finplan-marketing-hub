
import React from 'react';

interface DashboardHeaderProps {
  userName?: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ userName }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold">لوحة التحكم</h1>
      <p className="text-muted-foreground mt-2">
        {userName ? `أهلاً بك ${userName} في نظام تحليل الأعمال` : 'أهلاً بك في نظام تحليل الأعمال'}
      </p>
    </div>
  );
};

export default DashboardHeader;
