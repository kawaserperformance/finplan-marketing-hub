
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Business } from '@/services/businessesService';
import { ExternalLink } from 'lucide-react';

interface BusinessCardProps {
  business: Business;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  return (
    <Card className="h-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
          <div>
            <CardTitle className="text-lg md:text-xl break-words">{business.name}</CardTitle>
            <CardDescription className="line-clamp-2">{business.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="text-sm text-muted-foreground">الهيكل القانوني:</span>
            <span className="font-medium">{business.legal_structure || 'غير محدد'}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="text-sm text-muted-foreground">تاريخ التأسيس:</span>
            <span className="font-medium">
              {business.establishment_date 
                ? new Date(business.establishment_date).toLocaleDateString('ar-SA') 
                : 'غير محدد'}
            </span>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button asChild size="sm" className="w-full sm:w-auto group">
            <Link to={`/dashboard/business/${business.id}`} className="flex items-center justify-center gap-2">
              عرض التفاصيل
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BusinessCard;
