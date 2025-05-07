
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import MarketInsightSection from '@/components/Market/MarketInsightSection';
import SegmentsHighlights from '@/components/Market/SegmentsHighlights';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent } from '@/components/ui/card';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* قسم الهيدر */}
      <header className="pt-8 pb-12 px-6 bg-gradient-to-r from-background via-background to-primary/5">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              حلّل بياناتك التجارية وطوّر استراتيجيتك التسويقية
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              منصة متكاملة لتحليل السوق المستهدف، حساب التكاليف، وتخطيط استراتيجيات التسويق الفعّالة لنشاطك التجاري
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link to="/auth">ابدأ الآن</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/dashboard">استعراض لوحة المعلومات</Link>
              </Button>
            </div>
          </div>
          {/* صورة توضيحية */}
          <div className="relative h-[300px] w-full max-w-md">
            <div className="absolute inset-0 rounded-lg overflow-hidden shadow-lg">
              <ChartCard chartType="market" className="h-full" />
            </div>
            <div className="absolute -right-4 -bottom-4 h-36 w-36 bg-primary/10 rounded-full -z-10"></div>
            <div className="absolute -left-4 -top-4 h-24 w-24 bg-primary/15 rounded-full -z-10"></div>
          </div>
        </div>
      </header>
      
      {/* قسم معلومات السوق المستهدف */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">تحليل السوق المستهدف</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              تعرف على السوق المستهدف والمنافسين وحجم السوق وحصتك السوقية من خلال أدوات التحليل المتقدمة
            </p>
          </div>
          
          <MarketInsightSection />
        </div>
      </section>
      
      {/* قسم شرائح العملاء */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">شرائح السوق المستهدف</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              تقسيم الشرائح المستهدفة حسب الخصائص الديموغرافية والسلوكية واحتياجاتهم
            </p>
          </div>
          
          <SegmentsHighlights />
        </div>
      </section>
      
      {/* قسم المميزات */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">مميزات تحليل السوق</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              اكتشف كيف يمكن لأدوات تحليل السوق أن تساعدك في تطوير نشاطك التجاري
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-md transition-all duration-300">
              <CardContent className="pt-8">
                <div className="rounded-full w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pie-chart"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-2">تحليل الحصة السوقية</h3>
                <p className="text-muted-foreground">
                  تحليل دقيق للحصة السوقية لنشاطك والمنافسين، مع توقعات للنمو المستقبلي.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-all duration-300">
              <CardContent className="pt-8">
                <div className="rounded-full w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-2">تحليل شرائح العملاء</h3>
                <p className="text-muted-foreground">
                  تحديد وتحليل شرائح العملاء المستهدفين لتخصيص العروض والتسويق بشكل فعال.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-md transition-all duration-300">
              <CardContent className="pt-8">
                <div className="rounded-full w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-2">تحليل اتجاهات السوق</h3>
                <p className="text-muted-foreground">
                  رصد وتحليل اتجاهات السوق لمساعدتك في اتخاذ قرارات مستنيرة واستباق التغييرات.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* قسم الدعوة للتسجيل */}
      <section className="py-12 bg-primary/10">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">ابدأ في تحليل السوق المستهدف الآن</h2>
            <p className="mb-8 text-muted-foreground max-w-2xl mx-auto">
              سجل الآن وابدأ في تحليل السوق المستهدف لنشاطك التجاري واكتشف الفرص التسويقية المتاحة
            </p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
              <Link to="/auth">إنشاء حساب مجاني</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* فوتر */}
      <footer className="py-6 px-6 bg-muted/20 border-t mt-auto">
        <div className="container mx-auto text-center text-muted-foreground">
          &copy; {new Date().getFullYear()} تحليل الأعمال. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
};

export default Home;
