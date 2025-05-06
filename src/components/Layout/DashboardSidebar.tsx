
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
  LogOut
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const DashboardSidebar = () => {
  const { pathname } = useLocation();
  const { signOut } = useAuth();

  const navItems = [
    { icon: LayoutDashboard, label: 'لوحة التحكم', href: '/dashboard' },
    { icon: Package, label: 'المنتجات والخدمات', href: '/dashboard/products' },
    { icon: Users, label: 'السوق المستهدف', href: '/dashboard/market' },
    { icon: PieChart, label: 'الخطة المالية', href: '/dashboard/financial' },
    { icon: TrendingUp, label: 'استراتيجية التسويق', href: '/dashboard/marketing' },
    { icon: BarChart3, label: 'المعلمات الحسابية', href: '/dashboard/parameters' },
    { icon: Settings, label: 'الإعدادات', href: '/dashboard/settings' },
  ];

  return (
    <div className="w-64 h-full border-l bg-background">
      <div className="px-4 py-6">
        <Link to="/" className="flex items-center mb-8">
          <BarChart3 className="h-6 w-6 text-primary mr-2" />
          <h1 className="text-xl font-semibold">نظام تحليل الأعمال</h1>
        </Link>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.href}
                asChild
                variant={pathname === item.href ? "secondary" : "ghost"}
                className={cn("w-full justify-start", pathname === item.href && "bg-muted")}
              >
                <Link to={item.href}>
                  <Icon className="ml-2 h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            );
          })}
          
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:text-destructive"
            onClick={() => signOut()}
          >
            <LogOut className="ml-2 h-4 w-4" />
            تسجيل الخروج
          </Button>
        </nav>
      </div>
    </div>
  );
};

export default DashboardSidebar;
