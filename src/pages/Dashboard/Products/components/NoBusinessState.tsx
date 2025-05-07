
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useBusinesses } from '@/hooks/useBusinesses';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface NoBusinessStateProps {
  onBusinessSelect: (businessId: string) => void;
}

const NoBusinessState: React.FC<NoBusinessStateProps> = ({ onBusinessSelect }) => {
  const { businesses, loading } = useBusinesses();

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>إدارة المنتجات والخدمات</CardTitle>
        <CardDescription>
          يرجى اختيار نشاط تجاري لعرض وإدارة المنتجات والخدمات الخاصة به.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {businesses.length === 0 ? (
          <div className="text-center p-6">
            <p className="mb-4 text-muted-foreground">
              لم تقم بإضافة أي نشاط تجاري بعد. قم بإضافة نشاط تجاري أولاً.
            </p>
            <Button asChild>
              <a href="/dashboard/newbusiness">إضافة نشاط تجاري</a>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-muted-foreground">
              اختر نشاط تجاري من القائمة:
            </p>
            <Select
              disabled={loading}
              onValueChange={onBusinessSelect}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="اختر النشاط التجاري" />
              </SelectTrigger>
              <SelectContent>
                {businesses.map((business) => (
                  <SelectItem key={business.id} value={business.id}>
                    {business.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default NoBusinessState;
