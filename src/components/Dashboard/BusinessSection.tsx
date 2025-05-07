
import React from 'react';
import { Button } from "@/components/ui/button";
import { PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LoadingContainer } from "@/components/shared/LoadingStates";
import { Business } from '@/services/businessesService';
import BusinessCard from './BusinessCard';
import EmptyBusinessState from './EmptyBusinessState';

interface BusinessSectionProps {
  businessList: Business[];
  loading: boolean;
}

const BusinessSection: React.FC<BusinessSectionProps> = ({ businessList, loading }) => {
  return (
    <LoadingContainer loading={loading} showSkeleton={true} skeletonHeight="h-40">
      {businessList.length === 0 ? (
        <EmptyBusinessState />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-xl font-semibold">الأنشطة التجارية</h2>
            <Button asChild size="sm" className="w-full sm:w-auto">
              <Link to="/dashboard/new-business" className="flex items-center justify-center gap-2">
                <PlusCircle className="ml-2 h-4 w-4" /> إضافة نشاط تجاري
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {businessList.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      )}
    </LoadingContainer>
  );
};

export default BusinessSection;
