
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const NoParametersWarning = () => {
  return (
    <Alert className="bg-amber-50 text-amber-800 border-amber-200">
      <AlertTriangle className="h-5 w-5 text-amber-600" />
      <AlertTitle className="text-amber-800">البيانات غير كافية للتحليل</AlertTitle>
      <AlertDescription className="text-amber-700">
        <p className="mb-4">لعرض التحليلات المتقدمة، يرجى إدخال البيانات التالية:</p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>عدد الوحدات الشهرية</li>
          <li>تكلفة الوحدة المباشرة</li>
          <li>التكلفة الثابتة الشهرية</li>
        </ul>
        <Link to="/dashboard/parameters">
          <Button size="sm" variant="outline" className="mt-2">
            إدخال البيانات المطلوبة
          </Button>
        </Link>
      </AlertDescription>
    </Alert>
  );
};
