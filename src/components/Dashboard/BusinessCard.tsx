
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Business } from '@/contexts/BusinessesContext';

interface BusinessCardProps {
  business: Business;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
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

export default BusinessCard;
