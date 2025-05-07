
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NoBusinessWarning = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">لا توجد أعمال تجارية</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-muted-foreground mb-4">يرجى إنشاء نشاط تجاري أولاً للبدء في استخدام تحليل نقطة التعادل</p>
        <Button asChild>
          <Link to="/dashboard/new-business" className="flex items-center gap-2">
            <PlusCircle className="h-4 w-4" />
            إنشاء نشاط تجاري
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};
