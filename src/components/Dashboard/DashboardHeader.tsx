
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, LayoutDashboard, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface DashboardHeaderProps {
  userName: string;
}

const DashboardHeader = ({ userName }: DashboardHeaderProps) => {
  // الحصول على التاريخ والوقت الحالي
  const currentDate = new Date();
  const formattedDate = new Intl.DateTimeFormat('ar', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(currentDate);

  // تحديد التحية حسب الوقت
  const hours = currentDate.getHours();
  let greeting = '';
  
  if (hours >= 5 && hours < 12) {
    greeting = 'صباح الخير';
  } else if (hours >= 12 && hours < 17) {
    greeting = 'مساء الخير';
  } else {
    greeting = 'مساء الخير';
  }

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-none shadow-sm">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
              <LayoutDashboard className="h-7 w-7 text-primary" />
              {greeting}, <span className="text-primary">{userName}</span>
            </h1>
            <p className="text-muted-foreground mt-2">
              مرحباً بك في لوحة معلومات نظام تحليل الأعمال
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2 mt-4 md:mt-0">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Calendar className="h-5 w-5" />
              <span>{formattedDate}</span>
            </div>
            <Button asChild size="sm" variant="outline" className="mt-2 group">
              <Link to="/dashboard/reports" className="flex items-center gap-1">
                <BarChart2 className="h-4 w-4" />
                عرض التقارير الدورية
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardHeader;
