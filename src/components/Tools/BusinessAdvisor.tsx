
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Check, Lightbulb, SendHorizontal } from 'lucide-react';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';

const BusinessAdvisor = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { businesses, selectedBusinessId, handleBusinessChange } = useBusinessSelector({});

  // نصائح مقترحة
  const suggestedPrompts = [
    "ما هي أفضل استراتيجية تسويق للمبتدئين؟",
    "كيف يمكنني تحسين نقطة التعادل لنشاطي التجاري؟",
    "ما هي أفضل ممارسات تحليل المنافسين؟",
    "كيف أحدد الميزانية المناسبة للتسويق عبر وسائل التواصل الاجتماعي؟"
  ];

  const handleSendQuery = () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    
    // محاكاة استجابة API
    setTimeout(() => {
      let generatedResponse = '';
      
      if (query.includes('استراتيجية تسويق')) {
        generatedResponse = 'لتطوير استراتيجية تسويق فعالة للمبتدئين، أنصح بالبدء بتحديد جمهورك المستهدف بدقة، ثم إنشاء محتوى قيم يلبي احتياجاتهم. ركز على منصة أو منصتين اجتماعيتين في البداية بدلاً من محاولة التواجد في كل مكان. قم بتخصيص ميزانية صغيرة للإعلانات المدفوعة لاختبار أي الرسائل تحقق أفضل تفاعل. استخدم التحليلات لتتبع النتائج وضبط استراتيجيتك بناءً على البيانات.';
      } else if (query.includes('نقطة التعادل')) {
        generatedResponse = 'لتحسين نقطة التعادل في نشاطك التجاري، يمكنك اتباع عدة استراتيجيات: 1) خفض التكاليف الثابتة من خلال إعادة التفاوض على الإيجارات أو الاستعانة بمصادر خارجية لبعض المهام، 2) زيادة هوامش الربح من خلال رفع الأسعار بشكل استراتيجي أو البحث عن موردين أرخص، 3) تحسين كفاءة العمليات لتقليل التكاليف المتغيرة، 4) زيادة متوسط قيمة الطلب من خلال البيع المتقاطع والبيع التصاعدي، 5) تحليل المنتجات والخدمات للتركيز على الأكثر ربحية.';
      } else if (query.includes('تحليل المنافسين')) {
        generatedResponse = 'أفضل ممارسات تحليل المنافسين تشمل: 1) تحديد منافسيك المباشرين وغير المباشرين، 2) تحليل منتجاتهم وخدماتهم ومقارنتها بما تقدمه، 3) دراسة استراتيجيات التسعير الخاصة بهم، 4) تحليل استراتيجيات التسويق والمحتوى، 5) تقييم نقاط القوة والضعف لديهم، 6) فهم تجربة العملاء التي يقدمونها، 7) مراقبة مراجعات العملاء والتغذية الراجعة، 8) تحديث التحليل بانتظام. استخدم هذه المعلومات لتحديد الفرص والثغرات في السوق التي يمكنك استغلالها.';
      } else if (query.includes('ميزانية') || query.includes('وسائل التواصل')) {
        generatedResponse = 'لتحديد ميزانية مناسبة للتسويق عبر وسائل التواصل الاجتماعي، ابدأ بتخصيص نسبة من إجمالي إيرادات نشاطك التجاري (عادة 5-15% للشركات الناشئة). قسم هذه الميزانية على المنصات المختلفة بناءً على تواجد جمهورك المستهدف. خصص 70% من الميزانية للإعلانات المدفوعة و30% لإنتاج المحتوى. ابدأ بميزانيات صغيرة للاختبار، ثم زد الإنفاق على الحملات الناجحة. راقب مقاييس الأداء الرئيسية مثل ROI وCPA وCPC، واضبط استراتيجيتك بناءً على النتائج.';
      } else {
        generatedResponse = 'شكراً على سؤالك. لتقديم إجابة أكثر دقة، يرجى تقديم مزيد من التفاصيل عن نشاطك التجاري والتحديات المحددة التي تواجهها. يمكنك أيضاً الاستفادة من أدوات التحليل المتاحة في النظام مثل محلل المنافسين ومخطط ميزانية التسويق للحصول على رؤى أكثر تخصيصاً لنشاطك.';
      }
      
      setResponse(generatedResponse);
      setIsLoading(false);
    }, 2000);
  };

  const usePrompt = (prompt: string) => {
    setQuery(prompt);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          مستشار الأعمال الذكي
        </CardTitle>
        <CardDescription>
          احصل على نصائح وإرشادات مخصصة لنشاطك التجاري
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {businesses.length > 0 && (
          <div className="mb-4">
            <label htmlFor="business-select" className="block text-sm font-medium mb-1">
              اختر النشاط التجاري
            </label>
            <select
              id="business-select"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={selectedBusinessId}
              onChange={(e) => handleBusinessChange(e.target.value)}
            >
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </select>
          </div>
        )}
        
        <div className="space-y-2">
          <label className="block text-sm font-medium">أسئلة مقترحة:</label>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => usePrompt(prompt)}
              >
                {prompt}
              </Button>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col space-y-2">
          <label htmlFor="query" className="text-sm font-medium">
            سؤالك:
          </label>
          <div className="flex space-x-2 space-x-reverse">
            <Textarea
              id="query"
              placeholder="اكتب سؤالك هنا..."
              className="resize-none flex-grow"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button
              onClick={handleSendQuery}
              disabled={!query.trim() || isLoading}
              className="flex-shrink-0 h-full"
            >
              {isLoading ? (
                <span className="animate-spin h-4 w-4 border-2 border-t-transparent rounded-full" />
              ) : (
                <SendHorizontal className="h-4 w-4" />
              )}
              <span className="sr-only">إرسال</span>
            </Button>
          </div>
        </div>
        
        {response && (
          <div className="mt-4 p-4 bg-muted rounded-md">
            <div className="flex items-start gap-3">
              <div className="bg-primary/20 p-1 rounded-full">
                <Check className="h-4 w-4 text-primary" />
              </div>
              <div className="text-sm">
                {response}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BusinessAdvisor;
