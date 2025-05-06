
import { Link, useLocation } from 'react-router-dom';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Home,
  LayoutDashboard,
  Settings,
  Package,
  Users,
  PieChart,
  TrendingUp,
  LogOut,
  PlusCircle,
  FileText
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ThemeToggle from '../Theme/ThemeToggle';

const DashboardSidebar = () => {
  const { pathname } = useLocation();
  const { signOut } = useAuth();

  const navItems = [
    { icon: LayoutDashboard, label: 'لوحة التحكم', href: '/dashboard' },
    { icon: Package, label: 'المنتجات والخدمات', href: '/dashboard/products' },
    { icon: Users, label: 'السوق المستهدف', href: '/dashboard/market' },
    { icon: PieChart, label: 'الخطة المالية', href: '/dashboard/financial' },
    { icon: TrendingUp, label: 'استراتيجية التسويق', href: '/dashboard/marketing' },
    { icon: FileText, label: 'التقارير والتحليلات', href: '/dashboard/reports' }, // إضافة رابط لصفحة التقارير
    { icon: BarChart3, label: 'المعلمات الحسابية', href: '/dashboard/parameters' },
    { icon: Settings, label: 'الإعدادات', href: '/dashboard/settings' },
  ];

  return (
    <div className="w-64 h-full border-l bg-sidebar-background text-sidebar-foreground">
      <div className="flex flex-col h-full">
        <div className="px-4 py-6">
          <Link to="/" className="flex items-center mb-8">
            <BarChart3 className="h-6 w-6 text-primary mr-2" />
            <h1 className="text-xl font-semibold">نظام تحليل الأعمال</h1>
          </Link>

          <Link to="/dashboard/new-business">
            <Button className="w-full mb-6 bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2">
              <PlusCircle className="h-4 w-4" />
              إنشاء نشاط جديد
            </Button>
          </Link>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Button
                  key={item.href}
                  asChild
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start transition-colors",
                    isActive ? "bg-sidebar-accent text-sidebar-primary font-medium" : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )}
                >
                  <Link to={item.href}>
                    <Icon className="ml-2 h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto px-4 py-6 border-t border-sidebar-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">الوضع المظلم</span>
            <ThemeToggle />
          </div>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => signOut()}
          >
            <LogOut className="ml-2 h-4 w-4" />
            تسجيل الخروج
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;
