
import React, { useState } from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, Plus, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Slider } from "@/components/ui/slider";

export interface Competitor {
  id: string;
  name: string;
  strengths: string;
  weaknesses: string;
  priceRating: number;
  qualityRating: number;
  marketSharePercentage: number;
}

interface CompetitorsMatrixProps {
  competitors: Competitor[];
  onSaveCompetitor?: (competitor: Competitor) => void;
  onDeleteCompetitor?: (id: string) => void;
  isYourBusiness?: (competitor: Competitor) => boolean;
  businessName?: string;
}

const CompetitorsMatrix = ({ 
  competitors = [], 
  onSaveCompetitor,
  onDeleteCompetitor,
  isYourBusiness = (competitor) => competitor.name === 'نشاطك التجاري',
  businessName = 'نشاطك التجاري'
}: CompetitorsMatrixProps) => {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editCompetitor, setEditCompetitor] = useState<Competitor | null>(null);
  
  // Get sample competitors if none provided
  const effectiveCompetitors = competitors.length > 0 ? competitors : [
    { id: '1', name: 'المنافس الأول', strengths: 'سعر منخفض، انتشار واسع', weaknesses: 'جودة منخفضة، خدمة عملاء ضعيفة', priceRating: 4, qualityRating: 2, marketSharePercentage: 35 },
    { id: '2', name: 'المنافس الثاني', strengths: 'جودة عالية، سمعة جيدة', weaknesses: 'سعر مرتفع، توفر محدود', priceRating: 2, qualityRating: 5, marketSharePercentage: 20 },
    { id: '3', name: businessName, strengths: 'جودة متميزة، خدمة عملاء ممتازة', weaknesses: 'وعي محدود بالعلامة التجارية', priceRating: 3, qualityRating: 4, marketSharePercentage: 25 }
  ];

  const handleAddCompetitor = () => {
    setEditCompetitor({
      id: '', // Will be generated on save
      name: '',
      strengths: '',
      weaknesses: '',
      priceRating: 3,
      qualityRating: 3,
      marketSharePercentage: 10
    });
    setDialogOpen(true);
  };

  const handleEditCompetitor = (competitor: Competitor) => {
    // Don't allow editing your own business through this dialog
    if (isYourBusiness(competitor)) {
      toast({
        title: "لا يمكن تعديل نشاطك التجاري هنا",
        description: "لتعديل بيانات نشاطك التجاري، استخدم نموذج بيانات النشاط التجاري",
        variant: "default",
      });
      return;
    }
    setEditCompetitor({...competitor});
    setDialogOpen(true);
  };

  const handleSaveCompetitor = () => {
    if (!editCompetitor) return;
    
    if (!editCompetitor.name.trim()) {
      toast({
        title: "خطأ في البيانات",
        description: "اسم المنافس مطلوب",
        variant: "destructive",
      });
      return;
    }

    if (onSaveCompetitor) {
      // Generate an ID if this is a new competitor
      const competitorToSave = editCompetitor.id 
        ? editCompetitor 
        : { ...editCompetitor, id: Math.random().toString(36).substring(2, 9) };
      onSaveCompetitor(competitorToSave);
      toast({
        title: "تم الحفظ بنجاح",
        description: "تم حفظ بيانات المنافس بنجاح",
      });
    } else {
      console.log('تم الحفظ (وضع العرض فقط):', editCompetitor);
    }
    
    setDialogOpen(false);
    setEditCompetitor(null);
  };

  const renderRatingStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`text-lg ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle>تحليل المنافسين</CardTitle>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleAddCompetitor}
                  className="flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  إضافة منافس
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>أضف منافس جديد للتحليل</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <CardDescription>
          مقارنة نشاطك التجاري بالمنافسين في السوق
        </CardDescription>
      </CardHeader>
      <CardContent>
        {effectiveCompetitors.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            لا يوجد منافسين حاليًا. قم بإضافة منافسين للتحليل.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المنافس</TableHead>
                  <TableHead>نقاط القوة</TableHead>
                  <TableHead>نقاط الضعف</TableHead>
                  <TableHead>السعر</TableHead>
                  <TableHead>الجودة</TableHead>
                  <TableHead>الحصة السوقية</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {effectiveCompetitors.map((competitor) => (
                  <TableRow 
                    key={competitor.id}
                    className={isYourBusiness(competitor) ? 'bg-primary/10' : ''}
                  >
                    <TableCell className="font-medium">{competitor.name}</TableCell>
                    <TableCell className="max-w-[150px] truncate" title={competitor.strengths}>
                      {competitor.strengths}
                    </TableCell>
                    <TableCell className="max-w-[150px] truncate" title={competitor.weaknesses}>
                      {competitor.weaknesses}
                    </TableCell>
                    <TableCell>{renderRatingStars(competitor.priceRating)}</TableCell>
                    <TableCell>{renderRatingStars(competitor.qualityRating)}</TableCell>
                    <TableCell>{competitor.marketSharePercentage}%</TableCell>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleEditCompetitor(competitor)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Competitor Edit/Add Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editCompetitor?.id ? 'تعديل منافس' : 'إضافة منافس جديد'}</DialogTitle>
              <DialogDescription>
                أدخل معلومات المنافس وتقييمك له.
              </DialogDescription>
            </DialogHeader>
            {editCompetitor && (
              <div className="grid gap-4 py-4">
                <div className="grid items-center gap-2">
                  <Label htmlFor="competitor-name">اسم المنافس</Label>
                  <Input 
                    id="competitor-name" 
                    value={editCompetitor.name}
                    onChange={(e) => setEditCompetitor({...editCompetitor, name: e.target.value})}
                    placeholder="اسم الشركة المنافسة"
                  />
                </div>
                
                <div className="grid items-center gap-2">
                  <Label htmlFor="competitor-strengths">نقاط القوة</Label>
                  <Textarea 
                    id="competitor-strengths" 
                    value={editCompetitor.strengths}
                    onChange={(e) => setEditCompetitor({...editCompetitor, strengths: e.target.value})}
                    placeholder="ما هي نقاط القوة الرئيسية لهذا المنافس؟"
                    rows={2}
                  />
                </div>
                
                <div className="grid items-center gap-2">
                  <Label htmlFor="competitor-weaknesses">نقاط الضعف</Label>
                  <Textarea 
                    id="competitor-weaknesses" 
                    value={editCompetitor.weaknesses}
                    onChange={(e) => setEditCompetitor({...editCompetitor, weaknesses: e.target.value})}
                    placeholder="ما هي نقاط الضعف الرئيسية لهذا المنافس؟"
                    rows={2}
                  />
                </div>
                
                <div className="grid items-center gap-2">
                  <Label>تقييم السعر (1-5): {editCompetitor.priceRating}</Label>
                  <Slider 
                    value={[editCompetitor.priceRating]}
                    min={1}
                    max={5}
                    step={1}
                    onValueChange={(value) => setEditCompetitor({...editCompetitor, priceRating: value[0]})}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>منخفض جدًا</span>
                    <span>مرتفع جدًا</span>
                  </div>
                </div>
                
                <div className="grid items-center gap-2">
                  <Label>تقييم الجودة (1-5): {editCompetitor.qualityRating}</Label>
                  <Slider 
                    value={[editCompetitor.qualityRating]}
                    min={1}
                    max={5}
                    step={1}
                    onValueChange={(value) => setEditCompetitor({...editCompetitor, qualityRating: value[0]})}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>منخفضة</span>
                    <span>ممتازة</span>
                  </div>
                </div>
                
                <div className="grid items-center gap-2">
                  <Label>نسبة الحصة السوقية (%): {editCompetitor.marketSharePercentage}</Label>
                  <Input 
                    type="number" 
                    min="1" 
                    max="100" 
                    value={editCompetitor.marketSharePercentage}
                    onChange={(e) => setEditCompetitor({
                      ...editCompetitor, 
                      marketSharePercentage: Math.min(100, Math.max(1, parseInt(e.target.value) || 0))
                    })}
                  />
                </div>
              </div>
            )}
            <DialogFooter className="gap-2">
              {editCompetitor?.id && onDeleteCompetitor && (
                <Button 
                  variant="destructive" 
                  onClick={() => {
                    onDeleteCompetitor(editCompetitor.id);
                    setDialogOpen(false);
                    setEditCompetitor(null);
                    toast({
                      title: "تم الحذف",
                      description: "تم حذف المنافس بنجاح",
                    });
                  }}
                >
                  حذف
                </Button>
              )}
              <Button type="submit" onClick={handleSaveCompetitor}>
                حفظ
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default CompetitorsMatrix;
