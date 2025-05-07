
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, ArrowRight, RefreshCw } from 'lucide-react';
import { useBusinesses } from "@/hooks/useBusinesses";
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface RecommendationType {
  id: number;
  title: string;
  description: string;
  category: 'financial' | 'marketing' | 'market' | 'general';
  impact: 'high' | 'medium' | 'low';
}

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'high':
      return 'bg-green-500';
    case 'medium':
      return 'bg-blue-500';
    case 'low':
      return 'bg-gray-500';
    default:
      return 'bg-gray-500';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'financial':
      return 'bg-amber-500';
    case 'marketing':
      return 'bg-purple-500';
    case 'market':
      return 'bg-cyan-500';
    case 'general':
      return 'bg-gray-500';
    default:
      return 'bg-gray-500';
  }
};

const BusinessAdvisor = () => {
  const { businesses } = useBusinesses();
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendationType[]>([]);
  
  const generateRecommendations = () => {
    setIsGenerating(true);
    
    // محاكاة للاتصال بالخدمات الخلفية لتوليد التوصيات
    setTimeout(() => {
      const sampleRecommendations: RecommendationType[] = [
        {
          id: 1,
          title: 'تحسين هامش الربح',
          description: 'يمكنك تحسين هامش الربح بنسبة 15% من خلال تخفيض تكاليف المواد الخام عن طريق التعاقد مع موردين بأسعار أفضل أو شراء كميات أكبر للحصول على خصومات.',
          category: 'financial',
          impact: 'high'
        },
        {
          id: 2,
          title: 'تنويع قنوات التسويق',
          description: 'نلاحظ أن 80% من ميزانية التسويق توجه لوسائل التواصل الاجتماعي. يمكنك تحسين النتائج من خلال توزيع الميزانية على قنوات أخرى مثل التسويق بالمحتوى وإعلانات البحث.',
          category: 'marketing',
          impact: 'medium'
        },
        {
          id: 3,
          title: 'استهداف شريحة سوقية جديدة',
          description: 'تحليلنا يشير إلى وجود فرصة لاستهداف شريحة الشباب (18-24 سنة) التي تمثل 30% من السوق المحتمل وغير مستهدفة حالياً في استراتيجيتك.',
          category: 'market',
          impact: 'high'
        },
        {
          id: 4,
          title: 'تحسين استراتيجية التسعير',
          description: 'أسعارك الحالية أقل من المنافسين بنسبة 15% مع تقديم جودة أعلى. يمكنك زيادة الأسعار تدريجياً لتحسين الإيرادات مع الحفاظ على القدرة التنافسية.',
          category: 'financial',
          impact: 'medium'
        },
        {
          id: 5,
          title: 'تطوير برنامج ولاء العملاء',
          description: 'إنشاء برنامج ولاء للعملاء يمكن أن يزيد من معدل الاحتفاظ بالعملاء بنسبة 20% ويزيد من قيمة العميل مدى الحياة.',
          category: 'marketing',
          impact: 'medium'
        },
        {
          id: 6,
          title: 'تقليل فترة استرداد رأس المال',
          description: 'يمكنك تقليل فترة استرداد رأس المال من خلال التركيز على المنتجات/الخدمات ذات هامش الربح الأعلى والتكلفة المتغيرة الأقل.',
          category: 'financial',
          impact: 'low'
        }
      ];
      
      setRecommendations(sampleRecommendations);
      setIsGenerating(false);
    }, 2000);
  };
  
  const resetRecommendations = () => {
    setRecommendations([]);
  };

  return (
    <div className="space-y-4">
      {businesses.length > 0 && recommendations.length === 0 ? (
        <div className="text-center p-6 bg-muted/20 rounded-lg border border-dashed">
          <BrainCircuit className="mx-auto h-12 w-12 text-primary/50 mb-3" />
          <h3 className="font-semibold text-lg">المساعد الذكي للأعمال</h3>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            استفد من تحليل بياناتك للحصول على توصيات مخصصة لتحسين أداء نشاطك التجاري
          </p>
          <Button 
            onClick={generateRecommendations} 
            className="mt-4"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 me-2 animate-spin" /> جاري التحليل...
              </>
            ) : (
              <>
                توليد التوصيات <ArrowRight className="h-4 w-4 ms-2" />
              </>
            )}
          </Button>
        </div>
      ) : recommendations.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">التوصيات المخصصة</h3>
            <Button variant="outline" size="sm" onClick={resetRecommendations}>
              <RefreshCw className="h-4 w-4 me-2" /> توليد توصيات جديدة
            </Button>
          </div>
          
          <Separator />
          
          <div className="grid gap-4">
            {recommendations.map((rec) => (
              <Card key={rec.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={getCategoryColor(rec.category)}>
                        {rec.category === 'financial' ? 'مالي' : 
                         rec.category === 'marketing' ? 'تسويقي' : 
                         rec.category === 'market' ? 'سوق' : 'عام'}
                      </Badge>
                      <Badge className={getImpactColor(rec.impact)}>
                        {rec.impact === 'high' ? 'تأثير عالي' : 
                         rec.impact === 'medium' ? 'تأثير متوسط' : 'تأثير منخفض'}
                      </Badge>
                    </div>
                    <h4 className="font-medium text-base">{rec.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center p-6">
          <p className="text-muted-foreground">يرجى إنشاء نشاط تجاري أولاً للحصول على التوصيات</p>
        </div>
      )}
    </div>
  );
};

export default BusinessAdvisor;
