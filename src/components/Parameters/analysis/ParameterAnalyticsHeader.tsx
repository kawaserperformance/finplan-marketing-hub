
import React from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { Card } from '@/components/ui/card';
import { BarChart2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

// Changed to named export to match imports in other files
export const ParameterAnalyticsHeader = () => {
  const { selectedBusinessId, businesses } = useParameters();
  
  const selectedBusiness = businesses.find(b => b.id === selectedBusinessId);
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">التحليلات المتقدمة للمعلمات الأساسية</h2>
          <p className="text-muted-foreground">
            تحليلات متقدمة للمعلمات الأساسية ونقطة التعادل والتكاليف والعائد على الاستثمار
          </p>
        </div>
        <Link to="/dashboard/parameters">
          <Button variant="outline" size="sm" className="flex items-center gap-1">
            العودة للمعلمات
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
      
      <Card className="bg-muted/40 p-4">
        <div className="flex items-center gap-2">
          <BarChart2 className="h-5 w-5 text-primary" />
          <p className="text-sm">
            {selectedBusiness ? (
              <span>تحليلات النشاط التجاري: <strong>{selectedBusiness.name}</strong></span>
            ) : (
              <span>الرجاء تحديد نشاط تجاري لمشاهدة التحليلات</span>
            )}
          </p>
        </div>
      </Card>
    </div>
  );
};

// Also add default export for backward compatibility
export default ParameterAnalyticsHeader;
