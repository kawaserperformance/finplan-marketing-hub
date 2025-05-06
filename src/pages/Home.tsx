
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-4 px-6 bg-background border-b">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">تحليل الأعمال</h1>
          <nav className="space-x-4">
            <Button variant="ghost" asChild>
              <Link to="/login">تسجيل الدخول</Link>
            </Button>
            <Button asChild>
              <Link to="/register">إنشاء حساب</Link>
            </Button>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold mb-6">منصة تحليل الأعمال التجارية</h2>
          <p className="text-xl mb-8">
            أداة متكاملة لتحليل نشاطك التجاري، حساب التكاليف، وتخطيط استراتيجيات التسويق
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link to="/register">ابدأ الآن</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/login">تسجيل الدخول</Link>
            </Button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-card p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-bold mb-3">تحليل التكاليف</h3>
            <p className="text-muted-foreground">
              احسب تكاليف نشاطك التجاري بدقة وحدد نقطة التعادل ونسبة الربحية
            </p>
          </div>
          
          <div className="bg-card p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-bold mb-3">استراتيجيات التسويق</h3>
            <p className="text-muted-foreground">
              خطط لميزانية التسويق وحدد القنوات الأكثر فعالية لنشاطك التجاري
            </p>
          </div>
          
          <div className="bg-card p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-bold mb-3">معلومات السوق</h3>
            <p className="text-muted-foreground">
              تعرف على السوق المستهدف والمنافسين وحجم السوق وحصتك السوقية
            </p>
          </div>
        </div>
      </main>
      
      <footer className="py-6 px-6 bg-muted/20 border-t">
        <div className="container mx-auto text-center text-muted-foreground">
          &copy; {new Date().getFullYear()} تحليل الأعمال. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
};

export default Home;
