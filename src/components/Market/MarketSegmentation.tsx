import React, { useState } from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Layers, Filter, PlusCircle, X } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { MarketSegment } from "@/hooks/useMarketSegments";

interface MarketSegmentationProps {
  segments?: MarketSegment[];
  onSaveSegment?: (segment: MarketSegment) => Promise<boolean>;
  onDeleteSegment?: (id: string) => Promise<boolean>;
  loading?: boolean;
}

const MarketSegmentation = ({ 
  segments = [], 
  onSaveSegment,
  onDeleteSegment,
  loading = false
}: MarketSegmentationProps) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('demographic');
  const [segmentView, setSegmentView] = useState<'pie' | 'list'>('pie');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSegment, setEditingSegment] = useState<MarketSegment | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const segmentColors = {
    demographic: ['#29e45c', '#03062f', '#ffde59', '#0ea5e9', '#f43f5e'],
    geographic: ['#0ea5e9', '#6366f1', '#84cc16', '#f97316', '#8b5cf6'],
    behavioral: ['#f97316', '#ec4899', '#8b5cf6', '#14b8a6', '#eab308'],
    psychographic: ['#14b8a6', '#eab308', '#f43f5e', '#29e45c', '#03062f'],
  };
  
  // Determine which segments to display based on the active tab
  const getSegmentsByType = (): MarketSegment[] => {
    return segments.filter(segment => segment.type === activeTab);
  };

  const currentSegments = getSegmentsByType();

  const handleAddSegment = () => {
    const newSegment: MarketSegment = {
      id: '',
      name: '',
      value: 10,
      color: segmentColors[activeTab as keyof typeof segmentColors][0],
      description: '',
      type: activeTab as 'demographic' | 'geographic' | 'behavioral' | 'psychographic'
    };
    setEditingSegment(newSegment);
    setDialogOpen(true);
  };

  const handleEditSegment = (segment: MarketSegment) => {
    setEditingSegment({...segment});
    setDialogOpen(true);
  };

  const handleDeleteSegment = async (id: string) => {
    if (!onDeleteSegment) return;
    
    setIsSubmitting(true);
    const success = await onDeleteSegment(id);
    if (!success) {
      toast({
        title: "فشل حذف الشريحة",
        description: "تعذر حذف الشريحة، يرجى المحاولة مرة أخرى",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  const handleSaveSegment = async () => {
    if (!editingSegment || !editingSegment.name) {
      toast({
        title: "بيانات غير مكتملة",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }
    
    if (!onSaveSegment) {
      console.log('تم الحفظ (وضع العرض فقط):', editingSegment);
      setDialogOpen(false);
      return;
    }
    
    setIsSubmitting(true);
    const success = await onSaveSegment(editingSegment);
    
    if (success) {
      setDialogOpen(false);
      setEditingSegment(null);
    }
    
    setIsSubmitting(false);
  };

  // تحليل الشرائح الأكثر ربحية
  const getProfitabilityAnalysis = () => {
    if (currentSegments.length === 0) return 'لا توجد بيانات كافية للتحليل.';
    
    const largestSegment = [...currentSegments].sort((a, b) => b.value - a.value)[0];
    
    switch (activeTab) {
      case 'demographic': 
        return `الفئة ${largestSegment.name} هي الأكثر أهمية حيث تشكل ${largestSegment.value}% من السوق ${largestSegment.description ? `و${largestSegment.description}` : ''}.`;
      case 'geographic': 
        return `${largestSegment.name} هي الأكثر أهمية حيث تشكل ${largestSegment.value}% من السوق ${largestSegment.description ? `و${largestSegment.description}` : ''}.`;
      case 'behavioral': 
        return `${largestSegment.name} هم الأكثر أهمية حيث يشكلون ${largestSegment.value}% من العملاء ${largestSegment.description ? `و${largestSegment.description}` : ''}.`;
      case 'psychographic': 
        return `${largestSegment.name} هم الأكثر أهمية حيث يشكلون ${largestSegment.value}% من العملاء ${largestSegment.description ? `و${largestSegment.description}` : ''}.`;
      default: 
        return 'لا توجد بيانات كافية للتحليل.';
    }
  };

  // Get recommendations based on segment type
  const getRecommendations = () => {
    if (currentSegments.length === 0) return [];
    
    const largestSegment = [...currentSegments].sort((a, b) => b.value - a.value)[0];
    const secondLargest = currentSegments.length > 1 
      ? [...currentSegments].sort((a, b) => b.value - a.value)[1] 
      : null;
    
    switch (activeTab) {
      case 'demographic': 
        return [
          `التركيز على ${largestSegment.name} في الحملات التسويقية الرئيسية`,
          secondLargest && `تصميم عروض خاصة لفئة ${secondLargest.name} لتنمية هذه الشريحة`
        ].filter(Boolean);
      case 'geographic': 
        return [
          `زيادة الإنفاق التسويقي في ${largestSegment.name} للحفاظ على الحصة السوقية`,
          secondLargest && `استكشاف فرص النمو في ${secondLargest.name} بعروض مخصصة`
        ].filter(Boolean);
      case 'behavioral': 
        return [
          `برامج ولاء للمحافظة على ${largestSegment.name}`,
          secondLargest && `عروض محدودة لتحويل ${secondLargest.name} إلى منتظمين`
        ].filter(Boolean);
      case 'psychographic': 
        return [
          `التركيز على جودة المنتج في الحملات الموجهة للـ${largestSegment.name}`,
          secondLargest && `تقديم عروض القيمة المضافة للـ${secondLargest.name}`
        ].filter(Boolean);
    }
    
    return [];
  };

  const validateSegmentTotal = () => {
    if (currentSegments.length === 0) return true;
    
    const total = currentSegments.reduce((sum, segment) => sum + segment.value, 0);
    return Math.abs(100 - total) < 1; // Allow small rounding errors
  };

  const renderTooltipContent = ({ payload }: any) => {
    if (!payload || !payload.length) return null;
    
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid gap-1.5 p-2">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center gap-2">
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="min-w-24 flex-1 font-medium text-muted-foreground">
                {entry.name}
              </span>
              <span className="font-medium tabular-nums">
                {`${entry.value}%`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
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
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleAddSegment}
              disabled={loading}
              className="flex items-center gap-1"
            >
              <PlusCircle className="h-4 w-4 ml-1" />
              إضافة شريحة
            </Button>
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

        {!validateSegmentTotal() && (
          <div className="mb-4 p-2 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-amber-700">
              مجموع نسب الشرائح يجب أن يساوي 100%. المجموع الحالي: 
              {currentSegments.reduce((sum, segment) => sum + segment.value, 0)}%
            </p>
          </div>
        )}

        {loading ? (
          <div className="h-[250px] flex items-center justify-center">
            <p className="text-muted-foreground">جاري تحميل البيانات...</p>
          </div>
        ) : currentSegments.length === 0 ? (
          <div className="h-[250px] flex flex-col items-center justify-center">
            <p className="text-muted-foreground mb-4">لا توجد شرائح مضافة لهذه الفئة</p>
            <Button onClick={handleAddSegment} variant="outline">
              <PlusCircle className="h-4 w-4 ml-2" />
              إضافة شريحة جديدة
            </Button>
          </div>
        ) : segmentView === 'pie' ? (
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
                    nameKey="name"
                  >
                    {currentSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                  <ChartTooltip content={renderTooltipContent} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        ) : (
          <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
            {currentSegments.map((segment, index) => (
              <div key={index} className="p-3 border rounded-md relative group">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <div
                      className="w-3 h-3 ml-2 rounded-sm"
                      style={{ backgroundColor: segment.color }}
                    />
                    <span className="font-medium">{segment.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{segment.value}%</Badge>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleEditSegment(segment)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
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
          
          {getRecommendations().length > 0 && (
            <div className="mt-3">
              <h4 className="text-sm font-medium mb-1">التوصيات للاستهداف:</h4>
              <ul className="list-disc list-inside text-xs space-y-1 text-muted-foreground mr-4">
                {getRecommendations().map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Segment Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingSegment?.id ? 'تعديل شريحة' : 'إضافة شريحة جديدة'}</DialogTitle>
              <DialogDescription>
                {activeTab === 'demographic' && 'أضف معلومات عن شريحة ديموغرافية (عمرية، جنس، دخل، الخ)'}
                {activeTab === 'geographic' && 'أضف معلومات عن شريحة جغرافية (منطقة، مدينة، بلد، الخ)'}
                {activeTab === 'behavioral' && 'أضف معلومات عن شريحة سلوكية (عادات الشراء، استخدام المنتج، الخ)'}
                {activeTab === 'psychographic' && 'أضف معلومات عن شريحة نفسية (اهتمامات، قيم، أسلوب حياة، الخ)'}
              </DialogDescription>
            </DialogHeader>
            {editingSegment && (
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right" htmlFor="segment-name">اسم الشريحة</Label>
                  <Input 
                    id="segment-name" 
                    className="col-span-3"
                    value={editingSegment.name}
                    onChange={(e) => setEditingSegment({...editingSegment, name: e.target.value})}
                    placeholder="ادخل اسم الشريحة"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right" htmlFor="segment-value">النسبة (%)</Label>
                  <Input 
                    id="segment-value" 
                    type="number" 
                    className="col-span-3"
                    value={editingSegment.value}
                    onChange={(e) => setEditingSegment({
                      ...editingSegment, 
                      value: Math.min(100, Math.max(0, parseInt(e.target.value) || 0))
                    })}
                    min="0"
                    max="100"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right" htmlFor="segment-color">اللون</Label>
                  <div className="col-span-3 flex gap-2 flex-wrap">
                    {segmentColors[activeTab as keyof typeof segmentColors].map((color) => (
                      <div 
                        key={color} 
                        className={`h-6 w-6 rounded-full border cursor-pointer ${editingSegment.color === color ? 'ring-2 ring-offset-2 ring-primary' : 'border-gray-300'}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setEditingSegment({...editingSegment, color})}
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right" htmlFor="segment-description">الوصف</Label>
                  <Textarea 
                    id="segment-description" 
                    className="col-span-3" 
                    rows={3}
                    value={editingSegment.description || ''}
                    onChange={(e) => setEditingSegment({...editingSegment, description: e.target.value})}
                    placeholder="وصف اختياري للشريحة"
                  />
                </div>
              </div>
            )}
            <DialogFooter className="flex items-center justify-between">
              {editingSegment?.id && onDeleteSegment && (
                <Button
                  variant="destructive"
                  onClick={() => {
                    handleDeleteSegment(editingSegment.id);
                    setDialogOpen(false);
                  }}
                  disabled={isSubmitting}
                >
                  حذف الشريحة
                </Button>
              )}
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={isSubmitting}>
                  إلغاء
                </Button>
                <Button onClick={handleSaveSegment} disabled={isSubmitting}>
                  {isSubmitting ? 'جاري الحفظ...' : 'حفظ الشريحة'}
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default MarketSegmentation;
