
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";
import { exportChartAsImage } from '@/utils/chartExport';

interface MarketExportOptionsProps {
  businessName?: string;
}

const MarketExportOptions = ({ businessName = "نشاطي التجاري" }: MarketExportOptionsProps) => {
  const handleExportPDF = () => {
    toast.info("جاري تحضير التقرير...");
    
    // Simulating PDF generation delay
    setTimeout(() => {
      toast.success("تم تصدير تقرير السوق بنجاح");
    }, 2000);
  };

  const handleExportExcel = () => {
    toast.info("جاري تحضير البيانات...");
    
    // Simulating Excel generation delay
    setTimeout(() => {
      toast.success("تم تصدير بيانات السوق بنجاح");
    }, 1500);
  };

  const handleExportChartImage = () => {
    // Export market share chart as image
    exportChartAsImage('market-share-chart', `${businessName}-market-share`);
    toast.success("تم تصدير الرسم البياني كصورة");
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Download className="h-5 w-5 text-primary" />
          <CardTitle>تصدير بيانات السوق</CardTitle>
        </div>
        <CardDescription>
          تصدير تحليلات السوق بصيغ مختلفة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="flex items-center" onClick={handleExportPDF}>
            <FileText className="ml-2 h-4 w-4" />
            تقرير PDF
          </Button>
          <Button variant="outline" className="flex items-center" onClick={handleExportExcel}>
            <FileSpreadsheet className="ml-2 h-4 w-4" />
            جدول بيانات Excel
          </Button>
          <Button variant="outline" className="flex items-center" onClick={handleExportChartImage}>
            <Download className="ml-2 h-4 w-4" />
            تصدير الرسم البياني
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketExportOptions;
