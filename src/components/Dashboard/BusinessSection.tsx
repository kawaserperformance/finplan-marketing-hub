
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LoadingContainer } from "@/components/shared/LoadingStates";
import { Business } from '@/contexts/BusinessesContext';

// Updated interface to match the Business type from contexts/BusinessesContext
interface BusinessInfo extends Business {
  id: string;
  name: string;
  description: string | null;
  legal_structure: string | null;
  establishment_date: string | null;
}

interface BusinessSectionProps {
  businessList: BusinessInfo[];
  loading: boolean;
}

const BusinessCard = ({ business }: { business: BusinessInfo }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{business.name}</CardTitle>
        <CardDescription>{business.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-muted-foreground">الهيكل القانوني:</span>
            <span>{business.legal_structure || 'غير محدد'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">تاريخ التأسيس:</span>
            <span>
              {business.establishment_date 
                ? new Date(business.establishment_date).toLocaleDateString('ar-SA') 
                : 'غير محدد'}
            </span>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button asChild size="sm" variant="outline">
            <Link to={`/dashboard/business/${business.id}`}>
              عرض التفاصيل
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const BusinessSection: React.FC<BusinessSectionProps> = ({ businessList, loading }) => {
  return (
    <LoadingContainer loading={loading} showSkeleton={true} skeletonHeight="h-40">
      {businessList.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال</CardTitle>
            <CardDescription>
              قم بإضافة نشاط تجاري جديد للبدء في تحليله
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/dashboard/new-business">
                <PlusCircle className="ml-2 h-4 w-4" /> إضافة نشاط تجاري جديد
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">الأنشطة التجارية</h2>
            <Button asChild size="sm">
              <Link to="/dashboard/new-business">
                <PlusCircle className="ml-2 h-4 w-4" /> إضافة نشاط تجاري
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
