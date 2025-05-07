
import { CalendarIcon, ChartBar, FileText, Settings, TrendingUp, ArrowRight, Check, BarChart2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Layout/Navbar";
import HeroSection from "@/components/Dashboard/HeroSection";
import FeatureCard from "@/components/Dashboard/FeatureCard";
import StatCard from "@/components/Dashboard/StatCard";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

const Index = () => {
  const { user } = useAuth();
  
  // تكوين تأثيرات الظهور للعناصر
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };
  
  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main>
        <HeroSection user={user} />
        
        {/* زر التوجيه لبدء استخدام النظام */}
        <div className="container mx-auto px-4 py-8 text-center">
          {user ? (
            <motion.div 
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center gap-2 bg-primary/10 text-primary py-2 px-4 rounded-full mb-2">
                <Check size={16} />
                <span>مرحباً بك {user.user_metadata?.full_name || 'مستخدم'}</span>
              </div>
              <div className="flex gap-3 flex-wrap justify-center">
                <Button size="lg" asChild className="group bg-primary">
                  <Link to="/dashboard">
                    الذهاب إلى لوحة التحكم
                    <ArrowRight className="ms-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/dashboard/new-business">إنشاء نشاط تجاري جديد</Link>
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="max-w-xl mb-4 text-lg text-muted-foreground">
                قم بإنشاء حساب أو تسجيل الدخول لبدء استخدام نظام تحليل الأعمال
              </div>
              <div className="flex gap-3 flex-wrap justify-center">
                <Button size="lg" className="group bg-primary" asChild>
                  <Link to="/auth">
                    تسجيل الدخول
                    <ArrowRight className="ms-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/auth?tab=register">إنشاء حساب جديد</Link>
                </Button>
              </div>
            </motion.div>
          )}
        </div>
        
        {/* Stats Section */}
        <div className="bg-muted/50 py-12">
          <div className="container mx-auto px-4">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={item}>
                <StatCard 
                  icon={<TrendingUp />} 
                  title="معدل النمو" 
                  value="24%" 
                />
              </motion.div>
              <motion.div variants={item}>
                <StatCard 
                  icon={<ChartBar />} 
                  title="نسبة الربحية" 
                  value="18%" 
                />
              </motion.div>
              <motion.div variants={item}>
                <StatCard 
                  icon={<CalendarIcon />} 
                  title="نقطة التعادل" 
                  value="6 أشهر" 
                />
              </motion.div>
              <motion.div variants={item}>
                <StatCard 
                  icon={<FileText />} 
                  title="تحليلات منجزة" 
                  value="١٤٥٠+" 
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="py-16 container mx-auto px-4" id="features">
          <div className="text-center mb-12">
            <motion.h2 
              className="text-3xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              الميزات الرئيسية
            </motion.h2>
            <motion.p 
              className="text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              نظام متكامل لإدارة المعلومات التجارية وتحليل البيانات المالية والتسويقية للشركات
            </motion.p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.div variants={item}>
              <FeatureCard 
                icon={<BarChart2 />}
                title="إدارة بيانات النشاط التجاري"
                description="تخزين المعلومات الأساسية للنشاط التجاري مثل معلومات الشركة والمنتجات والخدمات"
              />
            </motion.div>
            <motion.div variants={item}>
              <FeatureCard 
                icon={<ChartBar />}
                title="التحليلات المالية"
                description="تحليل التكاليف وتوزيعها وحساب الربحية والعائد على الاستثمار وتقييم الكفاءة المالية"
              />
            </motion.div>
            <motion.div variants={item}>
              <FeatureCard 
                icon={<TrendingUp />}
                title="تخطيط ميزانية التسويق"
                description="تخصيص ميزانيات للقنوات التسويقية المختلفة وتحليل أدائها وتقييم الاستراتيجيات"
              />
            </motion.div>
          </motion.div>
        </div>
        
        {/* About Section */}
        <div className="bg-muted/50 py-16" id="about">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold mb-6">حول نظام تحليل الأعمال</h2>
                <p className="text-lg mb-6">
                  هذا النظام مصمم لمساعدة أصحاب الأعمال في إدارة معلومات أعمالهم، وتحليل التكاليف، وتخطيط استراتيجيات التسويق.
                </p>
                <p className="text-lg mb-6">
                  من خلال واجهة مستخدم سهلة الاستخدام ونظام تحليل بيانات قوي، يمكن للمستخدمين اتخاذ قرارات أفضل تستند إلى البيانات الدقيقة والتحليلات المتقدمة.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    <span>إعداد سهل</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>تحليلات متقدمة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChartBar className="h-5 w-5 text-primary" />
                    <span>تقارير شاملة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span>حفظ تلقائي للبيانات</span>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="bg-background border rounded-lg p-8"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold mb-4">مكونات النظام الرئيسية</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-1 mt-1">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <span className="font-medium">نظام إدارة البيانات التجارية</span>
                      <p className="text-muted-foreground text-sm mt-1">
                        تخزين المعلومات الأساسية للنشاط التجاري وتحديث وعرض بيانات السوق والمعلومات المالية
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-1 mt-1">
                      <ChartBar className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <span className="font-medium">نظام التحليلات المالية</span>
                      <p className="text-muted-foreground text-sm mt-1">
                        تحليل التكاليف وتوزيعها وتقييم الربحية والعائد على الاستثمار وتقديم توصيات للتحسين
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-1 mt-1">
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <span className="font-medium">نظام تخطيط ميزانية التسويق</span>
                      <p className="text-muted-foreground text-sm mt-1">
                        توزيع الميزانية على مراحل القمع التسويقي وتخصيصها للمنصات المختلفة وتقييم وتعديل الاستراتيجيات
                      </p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
        
      </main>
      
      {/* Footer */}
      <footer className="bg-background border-t mt-auto py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">© 2025 نظام تحليل الأعمال. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
