
import React, { useState } from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { Download, FileDown, FileImage, FileText, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { exportChartAsImage } from '@/utils/chartExport';
import { useToast } from "@/components/ui/use-toast";

interface MarketExportOptionsProps {
  businessName?: string;
}

const MarketExportOptions = ({ businessName = "نشاطك التجاري" }: MarketExportOptionsProps) => {
  const { toast } = useToast();
  const [exportFormat, setExportFormat] = useState("image");
  const [exportLoading, setExportLoading] = useState(false);
  
  const handleExportMarketData = async () => {
    setExportLoading(true);
    
    try {
      switch(exportFormat) {
        case 'image':
          // Export competitors matrix chart
          await exportChartAsImage('market-segments-chart', `تحليل-شرائح-سوق-${businessName}`);
          break;
          
        case 'pdf':
          toast({
            title: "قريباً",
            description: "سيتم توفير تصدير PDF قريباً",
          });
          break;
          
        case 'excel':
          toast({
            title: "قريباً",
            description: "سيتم توفير تصدير Excel قريباً",
          });
          break;
          
        default:
          toast({
            title: "خطأ في التصدير",
            description: "صيغة تصدير غير مدعومة",
            variant: "destructive",
          });
      }
    } catch (error) {
      console.error('خطأ في تصدير البيانات:', error);
      toast({
        title: "خطأ في التصدير",
        description: "حدث خطأ أثناء تصدير البيانات",
        variant: "destructive",
      });
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Share2 className="h-5 w-5 text-primary" />
          <CardTitle>خيارات التصدير والمشاركة</CardTitle>
        </div>
        <CardDescription>
          صدّر بيانات وتحليلات السوق لمشاركتها أو استخدامها في التقارير
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium">صيغة التصدير</label>
          <Select value={exportFormat} onValueChange={setExportFormat}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="اختر صيغة التصدير" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="image">
                <div className="flex items-center gap-2">
                  <FileImage className="h-4 w-4" />
                  <span>صورة (PNG)</span>
                </div>
              </SelectItem>
              <SelectItem value="pdf">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>تقرير PDF</span>
                </div>
              </SelectItem>
              <SelectItem value="excel">
                <div className="flex items-center gap-2">
                  <FileDown className="h-4 w-4" />
                  <span>جدول Excel</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          variant="default" 
          className="w-full flex items-center gap-2"
          onClick={handleExportMarketData}
          disabled={exportLoading}
        >
          <Download className="h-4 w-4" />
          {exportLoading ? 'جاري التصدير...' : 'تصدير البيانات'}
        </Button>
        
        <Separator />
        
        <div className="space-y-3">
          <h3 className="text-sm font-medium">بيانات يمكن تصديرها:</h3>
          <ul className="text-xs text-muted-foreground space-y-2">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              مخططات تقسيم السوق
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              بيانات المنافسين
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              تحليلات الاتجاهات
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              توقعات نمو السوق
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketExportOptions;
