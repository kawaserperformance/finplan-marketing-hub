
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FilePdf, Printer, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface MarketingExportOptionsProps {
  businessName: string | undefined;
}

const MarketingExportOptions = ({ businessName = 'النشاط التجاري' }: MarketingExportOptionsProps) => {
  const [isExporting, setIsExporting] = useState<boolean>(false);
  
  const handleExport = (format: 'pdf' | 'excel' | 'print') => {
    setIsExporting(true);
    
    // محاكاة عملية التصدير
    setTimeout(() => {
      setIsExporting(false);
      
      switch (format) {
        case 'pdf':
          toast.success('تم تصدير خطة التسويق بنجاح', {
            description: `تم تصدير خطة التسويق لـ ${businessName} بصيغة PDF`
          });
          break;
        case 'excel':
          toast.success('تم تصدير بيانات التسويق بنجاح', {
            description: `تم تصدير بيانات التسويق لـ ${businessName} بصيغة Excel`
          });
          break;
        case 'print':
          toast.success('جاهز للطباعة', {
            description: `تم تجهيز خطة التسويق لـ ${businessName} للطباعة`
          });
          break;
      }
    }, 1500);
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Download className="h-5 w-5 text-primary" />
          <CardTitle>تصدير وطباعة</CardTitle>
        </div>
        <CardDescription>
          خيارات تصدير وطباعة خطة التسويق الخاصة بك
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            variant="outline" 
            className="flex items-center gap-2 h-16" 
            disabled={isExporting}
            onClick={() => handleExport('pdf')}
          >
            <FilePdf className="h-5 w-5 text-red-500" />
            <div className="text-right">
              <div>تصدير كملف PDF</div>
              <div className="text-xs text-muted-foreground">تقرير كامل بتنسيق PDF</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            className="flex items-center gap-2 h-16" 
            disabled={isExporting}
            onClick={() => handleExport('excel')}
          >
            <FileText className="h-5 w-5 text-green-500" />
            <div className="text-right">
              <div>تصدير كملف Excel</div>
              <div className="text-xs text-muted-foreground">بيانات رقمية للتحليل</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            className="flex items-center gap-2 h-16" 
            disabled={isExporting}
            onClick={() => handleExport('print')}
          >
            <Printer className="h-5 w-5 text-blue-500" />
            <div className="text-right">
              <div>طباعة خطة التسويق</div>
              <div className="text-xs text-muted-foreground">نسخة مطبوعة للمشاركة</div>
            </div>
          </Button>
        </div>
        
        <div className="text-xs text-muted-foreground mt-4 p-2 bg-muted/20 rounded">
          <p>قم بتصدير خطة التسويق الخاصة بك للمشاركة مع فريقك أو المستثمرين. يمكنك تصدير الخطة بعدة تنسيقات أو طباعتها مباشرة.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingExportOptions;
