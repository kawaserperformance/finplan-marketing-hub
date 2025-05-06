
import React, { useState } from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Layers, Filter, PlusCircle } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface MarketSegmentProps {
  name: string;
  value: number;
  color: string;
  description?: string;
}

interface MarketSegmentationProps {
  segments?: MarketSegmentProps[];
  onAddSegment?: () => void;
}

const MarketSegmentation = ({ segments, onAddSegment }: MarketSegmentationProps) => {
  const [activeTab, setActiveTab] = useState('demographic');
  const [segmentView, setSegmentView] = useState<'pie' | 'list'>('pie');
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Default demographic segments if none are provided
  const defaultDemographicSegments: MarketSegmentProps[] = [
    { name: 'الشباب (18-30)', value: 35, color: '#29e45c', description: 'هذه الفئة تتميز بالإقبال على المنتجات التقنية والاهتمام بالتجارب الجديدة' },
    { name: 'البالغين (31-50)', value: 45, color: '#03062f', description: 'هذه الفئة تركز على القيمة والجودة وتتخذ قرارات شراء مدروسة' },
    { name: 'كبار السن (51+)', value: 20, color: '#ffde59', description: 'هذه الفئة تقدر خدمة العملاء والراحة وتفضل المنتجات التقليدية' }
  ];

  // Geographic segments
  const geographicSegments: MarketSegmentProps[] = [
    { name: 'المدن الكبرى', value: 55, color: '#0ea5e9', description: 'المناطق الحضرية ذات الكثافة السكانية العالية' },
    { name: 'المدن المتوسطة', value: 30, color: '#6366f1', description: 'المدن ذات الحجم المتوسط والنمو المستقر' },
    { name: 'المناطق الريفية', value: 15, color: '#84cc16', description: 'المناطق ذات الكثافة السكانية المنخفضة' }
  ];

  // Behavioral segments
  const behavioralSegments: MarketSegmentProps[] = [
    { name: 'المشترين المنتظمين', value: 25, color: '#f97316', description: 'عملاء يشترون بشكل متكرر ومنتظم' },
    { name: 'المشترين العرضيين', value: 40, color: '#ec4899', description: 'عملاء يشترون بشكل غير منتظم أو عند الحاجة فقط' },
    { name: 'المشترين الجدد', value: 35, color: '#8b5cf6', description: 'عملاء جدد لم يسبق لهم الشراء من قبل' }
  ];

  // Psychographic segments
  const psychographicSegments: MarketSegmentProps[] = [
    { name: 'المهتمين بالابتكار', value: 30, color: '#14b8a6', description: 'عملاء يبحثون عن أحدث المنتجات والابتكارات' },
    { name: 'الباحثين عن القيمة', value: 45, color: '#eab308', description: 'عملاء يركزون على القيمة مقابل المال' },
    { name: 'المهتمين بالجودة', value: 25, color: '#f43f5e', description: 'عملاء يفضلون الجودة العالية بغض النظر عن السعر' }
  ];

  const getSegmentsByType = () => {
    switch (activeTab) {
      case 'demographic': 
        return segments || defaultDemographicSegments;
      case 'geographic': 
        return geographicSegments;
      case 'behavioral': 
        return behavioralSegments;
      case 'psychographic': 
        return psychographicSegments;
      default: 
        return segments || defaultDemographicSegments;
    }
  };

  const currentSegments = getSegmentsByType();

  // تحليل الشرائح الأكثر ربحية
  const getProfitabilityAnalysis = () => {
    switch (activeTab) {
      case 'demographic': 
        return 'الفئة العمرية (31-50) هي الأكثر ربحية حيث تشكل 45% من السوق وتتميز بقدرة شرائية عالية.';
      case 'geographic': 
        return 'المدن الكبرى هي الأكثر ربحية حيث تشكل 55% من السوق وتتميز بارتفاع متوسط الدخل فيها.';
      case 'behavioral': 
        return 'المشترين المنتظمين هم الأكثر ربحية بالرغم من أنهم يشكلون 25% فقط من العملاء، لكنهم يمثلون 60% من الإيرادات.';
      case 'psychographic': 
        return 'المهتمين بالجودة هم الأكثر ربحية رغم أنهم يشكلون 25% فقط من العملاء، لكنهم على استعداد لدفع أسعار أعلى.';
      default: 
        return '';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Layers className="h-5 w-5 text-primary" />
            <CardTitle>تقسيم السوق</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Select value={segmentView} onValueChange={(val) => setSegmentView(val as 'pie' | 'list')}>
              <SelectTrigger className="w-[120px] h-8">
                <SelectValue placeholder="عرض" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pie">مخطط دائري</SelectItem>
                <SelectItem value="list">قائمة</SelectItem>
              </SelectContent>
            </Select>
            
            {onAddSegment && (
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <PlusCircle className="h-4 w-4 ml-2" />
                    إضافة شريحة
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>إضافة شريحة سوقية جديدة</DialogTitle>
                    <DialogDescription>أضف تفاصيل الشريحة السوقية الجديدة.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right" htmlFor="segment-name">اسم الشريحة</Label>
                      <Input id="segment-name" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right" htmlFor="segment-value">النسبة (%)</Label>
                      <Input id="segment-value" type="number" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right" htmlFor="segment-type">نوع الشريحة</Label>
                      <Select>
                        <SelectTrigger id="segment-type" className="col-span-3">
                          <SelectValue placeholder="اختر نوع الشريحة" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="demographic">ديموغرافية</SelectItem>
                          <SelectItem value="geographic">جغرافية</SelectItem>
                          <SelectItem value="behavioral">سلوكية</SelectItem>
                          <SelectItem value="psychographic">نفسية</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right" htmlFor="segment-color">اللون</Label>
                      <div className="col-span-3 flex gap-2">
                        {['#29e45c', '#03062f', '#ffde59', '#0ea5e9', '#f43f5e', '#8b5cf6'].map((color) => (
                          <div 
                            key={color} 
                            className="h-6 w-6 rounded-full border border-gray-300 cursor-pointer"
                            style={{ backgroundColor: color }}
                          ></div>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right" htmlFor="segment-description">الوصف</Label>
                      <Input id="segment-description" className="col-span-3" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={() => setDialogOpen(false)}>إضافة الشريحة</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
        <CardDescription>
          تحليل شرائح السوق المستهدفة حسب الخصائص المختلفة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="demographic">ديموغرافية</TabsTrigger>
            <TabsTrigger value="geographic">جغرافية</TabsTrigger>
            <TabsTrigger value="behavioral">سلوكية</TabsTrigger>
            <TabsTrigger value="psychographic">نفسية</TabsTrigger>
          </TabsList>
        </Tabs>

        {segmentView === 'pie' ? (
          <div className="h-[250px]">
            <ChartContainer
              id="market-segments-chart"
              className="h-full w-full"
              config={Object.fromEntries(
                currentSegments.map(segment => [
                  segment.name,
                  { color: segment.color }
                ])
              )}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={currentSegments}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {currentSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent 
                        formatter={(value) => [`${value}%`, 'نسبة الشريحة']}
                      />
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        ) : (
          <div className="space-y-4">
            {currentSegments.map((segment, index) => (
              <div key={index} className="p-3 border rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <div
                      className="w-3 h-3 ml-2 rounded-sm"
                      style={{ backgroundColor: segment.color }}
                    />
                    <span className="font-medium">{segment.name}</span>
                  </div>
                  <Badge variant="outline">{segment.value}%</Badge>
                </div>
                {segment.description && (
                  <p className="text-xs text-muted-foreground">{segment.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 p-4 bg-muted/10 border rounded-md">
          <div className="flex items-center mb-2">
            <Filter className="h-4 w-4 ml-2 text-primary" />
            <h3 className="font-semibold">تحليل الشرائح</h3>
          </div>
          <p className="text-sm">{getProfitabilityAnalysis()}</p>
          
          <div className="mt-3">
            <h4 className="text-sm font-medium mb-1">التوصيات للاستهداف:</h4>
            <ul className="list-disc list-inside text-xs space-y-1 text-muted-foreground mr-4">
              {activeTab === 'demographic' && (
                <>
                  <li>التركيز على الفئة العمرية (31-50) في الحملات التسويقية الرئيسية</li>
                  <li>تصميم عروض خاصة للشباب (18-30) لتنمية هذه الشريحة</li>
                </>
              )}
              {activeTab === 'geographic' && (
                <>
                  <li>زيادة الإنفاق التسويقي في المدن الكبرى للحفاظ على الحصة السوقية</li>
                  <li>استكشاف فرص النمو في المدن المتوسطة بعروض مخصصة</li>
                </>
              )}
              {activeTab === 'behavioral' && (
                <>
                  <li>برامج ولاء للمحافظة على المشترين المنتظمين</li>
                  <li>عروض محدودة لتحويل المشترين العرضيين إلى منتظمين</li>
                </>
              )}
              {activeTab === 'psychographic' && (
                <>
                  <li>التركيز على جودة المنتج في الحملات الموجهة للمهتمين بالجودة</li>
                  <li>تقديم عروض القيمة المضافة للباحثين عن القيمة</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketSegmentation;
