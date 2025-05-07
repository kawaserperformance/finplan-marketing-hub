
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Business } from '@/types/business';
import BusinessCard from './BusinessCard';
import EmptyBusinessState from './EmptyBusinessState';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

interface BusinessSectionProps {
  businessList: Business[];
  loading: boolean;
}

const BusinessSection: React.FC<BusinessSectionProps> = ({ businessList, loading }) => {
  if (loading) {
    return (
      <Card className="p-4">
        <CardContent className="flex items-center justify-center min-h-[200px]">
          <LoadingSpinner size="medium" />
        </CardContent>
      </Card>
    );
  }

  if (businessList.length === 0) {
    return <EmptyBusinessState />;
  }

  return (
    <Card>
      <CardHeader className="pb-3 flex flex-row justify-between items-center">
        <CardTitle>الأعمال التجارية</CardTitle>
        <Button asChild size="sm" className="gap-1">
          <Link to="/dashboard/new-business">
            <PlusCircle className="h-4 w-4" />
            <span>إضافة نشاط جديد</span>
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {businessList.slice(0, 3).map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
          
          {businessList.length > 3 && (
            <Card className="border-dashed border-2 hover:border-primary/50 transition-colors duration-300">
              <CardContent className="flex flex-col items-center justify-center h-full p-6 text-center">
                <p className="text-muted-foreground mb-3">
                  {businessList.length - 3} أنشطة تجارية أخرى
                </p>
                <Button asChild variant="ghost" size="sm" className="gap-1">
                  <Link to="/dashboard/products">
                    عرض جميع الأنشطة
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BusinessSection;
