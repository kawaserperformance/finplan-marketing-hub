
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { User } from "@supabase/supabase-js";

interface HeroSectionProps {
  user: User | null;
}

const HeroSection = ({ user }: HeroSectionProps) => {
  return (
    <div className="py-12 md:py-20 px-4 text-center relative overflow-hidden">
      {/* زخرفة خلفية */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/5 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/5 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold mb-6">نظام تحليل الأعمال التجارية</h1>
      
      <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
        حلّل بياناتك التجارية، وخطّط استراتيجيتك التسويقية، واتّخذ قرارات أفضل تستند إلى البيانات
      </p>
      
      {!user && (
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button size="lg" className="group" asChild>
            <Link to="/auth">
              ابدأ الآن
              <ArrowRight className="ms-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="#features">معرفة المزيد</Link>
          </Button>
        </div>
      )}
    </div>
  );
};

export default HeroSection;
