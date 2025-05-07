
import React from "react";
import { Lightbulb, AlertTriangle, CheckCircle2 } from "lucide-react";

interface ParameterTipsProps {
  activeTab: string;
}

export const ParameterTips: React.FC<ParameterTipsProps> = ({ activeTab }) => {
  const basicTips = [
    {
      title: "نقطة التعادل",
      content: "لتحسين نقطة التعادل، يمكنك زيادة السعر، خفض التكاليف المباشرة، أو تقليل التكاليف الثابتة.",
      icon: <Lightbulb className="h-5 w-5 text-amber-500" />,
    },
    {
      title: "هامش الربح",
      content: "هامش الربح المثالي يختلف حسب الصناعة. تأكد من مقارنة هامش ربحك مع متوسط الصناعة.",
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    },
    {
      title: "التكاليف المتغيرة",
      content: "تذكر أن زيادة حجم المبيعات يزيد التكاليف المتغيرة، لكن يقلل من تأثير التكاليف الثابتة.",
      icon: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    },
  ];

  const marketingTips = [
    {
      title: "قمع التسويق",
      content: "يساعد توزيع الميزانية على مراحل القمع التسويقي في تحقيق توازن بين الوعي بالعلامة التجارية والمبيعات.",
      icon: <Lightbulb className="h-5 w-5 text-amber-500" />,
    },
    {
      title: "أعلى القمع (TOFU)",
      content: "استثمر في أعلى القمع لزيادة الوعي بالعلامة التجارية وجذب عملاء جدد.",
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    },
    {
      title: "أسفل القمع (BOFU)",
      content: "ركز على أسفل القمع لتحويل العملاء المحتملين إلى عملاء فعليين وزيادة المبيعات.",
      icon: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    },
  ];

  const tips = activeTab === "basic" ? basicTips : marketingTips;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-medium">نصائح مفيدة</h3>
      </div>

      <div className="space-y-5">
        {tips.map((tip, index) => (
          <div key={index} className="bg-muted/30 p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="flex gap-2 items-start mb-1">
              {tip.icon}
              <h4 className="font-medium text-sm">{tip.title}</h4>
            </div>
            <p className="text-xs text-muted-foreground">{tip.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParameterTips;
