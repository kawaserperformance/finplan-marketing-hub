
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NoBusinessState: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>التحليل المالي</CardTitle>
        <CardDescription>
          لم يتم العثور على أي نشاط تجاري. قم بإضافة نشاط تجاري جديد لبدء التحليل المالي.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center py-8">
        <div className="text-center mb-6">
          <p className="text-muted-foreground mb-4">
            لاستخدام أدوات التحليل المالي، يجب إنشاء نشاط تجاري أولاً.
          </p>
        </div>
        <Button onClick={() => navigate('/dashboard/newbusiness')} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          إضافة نشاط تجاري جديد
        </Button>
      </CardContent>
    </Card>
  );
};

export default NoBusinessState;
