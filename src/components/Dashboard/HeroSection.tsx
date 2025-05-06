
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="py-12 md:py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">نظام تحليل الأعمال التجارية</h1>
      <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
        حلّل بياناتك التجارية، وخطّط استراتيجيتك التسويقية، واتّخذ قرارات أفضل تستند إلى البيانات
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Button size="lg" className="gap-2">
          ابدأ الآن
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button size="lg" variant="outline">
          معرفة المزيد
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
