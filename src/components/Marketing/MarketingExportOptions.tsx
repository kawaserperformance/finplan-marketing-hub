
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { FileText, Printer, Download, BarChart3, TrendingUp, FileSpreadsheet, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface MarketingExportOptionsProps {
  businessName: string | undefined;
}

const MarketingExportOptions = ({ businessName = 'النشاط التجاري' }: MarketingExportOptionsProps) => {
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [reportPeriod, setReportPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [reportType, setReportType] = useState<'basic' | 'advanced' | 'comprehensive'>('basic');
  
  const handleExport = (format: 'pdf' | 'excel' | 'print', reportCategory: string) => {
    setIsExporting(true);
    
    // محاكاة عملية التصدير
    setTimeout(() => {
      setIsExporting(false);
      
      const reportTypeText = reportType === 'basic' ? 'أساسي' : 
                             reportType === 'advanced' ? 'متقدم' : 'شامل';
      
      const periodText = reportPeriod === 'monthly' ? 'شهري' : 
                        reportPeriod === 'quarterly' ? 'ربع سنوي' : 'سنوي';
      
      switch (format) {
        case 'pdf':
          toast.success(`تم تصدير تقرير ${reportCategory} بنجاح`, {
            description: `تم تصدير تقرير ${reportCategory} (${reportTypeText} - ${periodText}) لـ ${businessName} بصيغة PDF`
          });
          break;
        case 'excel':
          toast.success(`تم تصدير بيانات ${reportCategory} بنجاح`, {
            description: `تم تصدير بيانات ${reportCategory} (${reportTypeText} - ${periodText}) لـ ${businessName} بصيغة Excel`
          });
          break;
        case 'print':
          toast.success('جاهز للطباعة', {
            description: `تم تجهيز تقرير ${reportCategory} (${reportTypeText} - ${periodText}) لـ ${businessName} للطباعة`
          });
          break;
      }
    }, 1500);
  };
  
  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Download className="h-5 w-5 text-primary" />
          <CardTitle>تصدير التقارير</CardTitle>
        </div>
        <CardDescription>
          تصدير تقارير مالية وتسويقية متقدمة لنشاطك التجاري
        </CardDescription>
      </CardHeader>
      
      <Tabs defaultValue="marketing" className="w-full">
        <TabsList className="mx-6 mb-2 grid grid-cols-3">
          <TabsTrigger value="marketing">تقارير التسويق</TabsTrigger>
          <TabsTrigger value="financial">التقارير المالية</TabsTrigger>
          <TabsTrigger value="market">تقارير السوق</TabsTrigger>
        </TabsList>
        
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="reportPeriod">الفترة الزمنية</Label>
                <Select
                  value={reportPeriod}
                  onValueChange={(value) => setReportPeriod(value as any)}
                >
                  <SelectTrigger id="reportPeriod" className="w-full">
                    <SelectValue placeholder="اختر الفترة الزمنية" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">تقرير شهري</SelectItem>
                    <SelectItem value="quarterly">تقرير ربع سنوي</SelectItem>
                    <SelectItem value="yearly">تقرير سنوي</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="reportType">نوع التقرير</Label>
                <Select
                  value={reportType}
                  onValueChange={(value) => setReportType(value as any)}
                >
                  <SelectTrigger id="reportType" className="w-full">
                    <SelectValue placeholder="اختر نوع التقرير" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">تقرير أساسي</SelectItem>
                    <SelectItem value="advanced">تقرير متقدم</SelectItem>
                    <SelectItem value="comprehensive">تقرير شامل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <TabsContent value="marketing" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ReportExportButton
                  icon={<FileText className="h-5 w-5 text-red-500" />}
                  title="تقرير أداء القنوات التسويقية"
                  description="تحليل أداء كل قناة تسويقية"
                  format="pdf"
                  onClick={() => handleExport('pdf', 'أداء القنوات التسويقية')}
                  disabled={isExporting}
                />
                
                <ReportExportButton
                  icon={<BarChart3 className="h-5 w-5 text-blue-600" />}
                  title="تقرير معدل التحويل"
                  description="تتبع تحويل الزوار إلى عملاء"
                  format="excel"
                  onClick={() => handleExport('excel', 'معدل التحويل')}
                  disabled={isExporting}
                />
                
                <ReportExportButton
                  icon={<TrendingUp className="h-5 w-5 text-green-600" />}
                  title="تقرير تكلفة اكتساب العملاء"
                  description="حساب CAC و LTV"
                  format="pdf"
                  onClick={() => handleExport('pdf', 'تكلفة اكتساب العملاء')}
                  disabled={isExporting}
                />
              </div>
            </TabsContent>
            
            <TabsContent value="financial" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ReportExportButton
                  icon={<TrendingUp className="h-5 w-5 text-purple-500" />}
                  title="تقرير التدفق النقدي"
                  description="تحليل إيرادات ومصروفات النشاط"
                  format="pdf"
                  onClick={() => handleExport('pdf', 'التدفق النقدي')}
                  disabled={isExporting}
                />
                
                <ReportExportButton
                  icon={<FileSpreadsheet className="h-5 w-5 text-green-500" />}
                  title="مؤشرات الأداء الرئيسية"
                  description="تحليل KPIs مقارنة بالأهداف"
                  format="excel"
                  onClick={() => handleExport('excel', 'مؤشرات الأداء')}
                  disabled={isExporting}
                />
                
                <ReportExportButton
                  icon={<Calendar className="h-5 w-5 text-blue-500" />}
                  title="التقارير الدورية المقارنة"
                  description="مقارنة الأداء عبر فترات زمنية"
                  format="pdf"
                  onClick={() => handleExport('pdf', 'التقارير المقارنة')}
                  disabled={isExporting}
                />
              </div>
            </TabsContent>
            
            <TabsContent value="market" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ReportExportButton
                  icon={<BarChart3 className="h-5 w-5 text-yellow-600" />}
                  title="تقرير المنافسين"
                  description="تحليل مقارن مع المنافسين"
                  format="pdf"
                  onClick={() => handleExport('pdf', 'المنافسين')}
                  disabled={isExporting}
                />
                
                <ReportExportButton
                  icon={<TrendingUp className="h-5 w-5 text-red-600" />}
                  title="تطور الحصة السوقية"
                  description="تتبع نمو الحصة السوقية"
                  format="excel"
                  onClick={() => handleExport('excel', 'الحصة السوقية')}
                  disabled={isExporting}
                />
                
                <ReportExportButton
                  icon={<FileText className="h-5 w-5 text-indigo-500" />}
                  title="اتجاهات السوق"
                  description="تحليل الفرص المستقبلية"
                  format="pdf"
                  onClick={() => handleExport('pdf', 'اتجاهات السوق')}
                  disabled={isExporting}
                />
              </div>
            </TabsContent>
          </div>
        </CardContent>
        
        <CardFooter className="flex flex-col items-start pt-0">
          <div className="text-xs text-muted-foreground mt-4 p-2 bg-muted/20 rounded">
            <p>قم بتصدير تقارير متقدمة لنشاطك التجاري لتحليل الأداء المالي والتسويقي بشكل مفصل. يمكنك اختيار نوع التقرير والفترة الزمنية المناسبة.</p>
          </div>
        </CardFooter>
      </Tabs>
    </Card>
  );
};

// مكون فرعي لأزرار تصدير التقارير
interface ReportExportButtonProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  format: 'pdf' | 'excel' | 'print';
  onClick: () => void;
  disabled: boolean;
}

const ReportExportButton = ({ 
  icon, 
  title, 
  description, 
  format, 
  onClick, 
  disabled 
}: ReportExportButtonProps) => {
  return (
    <Button 
      variant="outline" 
      className="flex items-center gap-2 h-20 justify-start p-4 border border-border/50 hover:bg-muted/50 transition-all" 
      disabled={disabled}
      onClick={onClick}
    >
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div className="text-right">
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
    </Button>
  );
};

export default MarketingExportOptions;
