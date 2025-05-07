
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  BarChart2,
  FileBarChart,
  LineChart,
  ChartPie,
  ChartArea,
  Menu,
  X,
  PanelLeft,
  Settings,
  Users,
  Database,
  PlusCircle,
  LogOut,
  Package,
  LayoutDashboard,
  Calculator,
  TrendingUp
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const DashboardSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut } = useAuth();
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // القائمة الرئيسية
  const mainNavItems = [
    { path: "/dashboard", label: "لوحة المعلومات", icon: <LayoutDashboard className="h-5 w-5" /> },
    { path: "/dashboard/products", label: "المنتجات", icon: <Package className="h-5 w-5" /> },
    { path: "/dashboard/market", label: "معلومات السوق", icon: <Users className="h-5 w-5" /> },
    { path: "/dashboard/financial", label: "التحليل المالي", icon: <LineChart className="h-5 w-5" /> },
  ];

  // قائمة التحليلات
  const analyticsNavItems = [
    { path: "/dashboard/marketing", label: "استراتيجية التسويق", icon: <ChartPie className="h-5 w-5" /> },
    { path: "/dashboard/parameters", label: "معلمات النشاط", icon: <Database className="h-5 w-5" /> },
    { path: "/dashboard/breakeven", label: "نقطة التعادل", icon: <TrendingUp className="h-5 w-5" /> },
    { path: "/dashboard/reports", label: "التقارير", icon: <FileBarChart className="h-5 w-5" /> },
    { path: "/dashboard/analytics", label: "التحليلات المتقدمة", icon: <ChartArea className="h-5 w-5" /> },
    { path: "/dashboard/tools", label: "الأدوات المساعدة", icon: <Calculator className="h-5 w-5" /> },
  ];

  // عناصر القائمة السفلية
  const bottomNavItems = [
    { path: "/dashboard/settings", label: "الإعدادات", icon: <Settings className="h-5 w-5" /> },
    { path: "/dashboard/new-business", label: "إضافة نشاط جديد", icon: <PlusCircle className="h-5 w-5" /> },
  ];

  // تطبيق الإعدادات الموحدة ل NavLink
  const NavItem = ({ item }: { item: { path: string; label: string; icon: JSX.Element } }) => {
    const isActive = location.pathname === item.path;
    
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <NavLink
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-300 ${
                isActive
                  ? "bg-primary/10 text-primary font-medium shadow-sm border-r-4 border-primary"
                  : "text-foreground/70 hover:bg-muted hover:text-foreground"
              }`}
              onClick={isMobile ? toggleSidebar : undefined}
              aria-label={item.label}
            >
              <span aria-hidden="true" className={`${isActive ? 'text-primary animate-pulse-slow' : ''}`}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{item.label}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    <aside
      className={`${
        isMobile
          ? isOpen
            ? "fixed inset-0 z-40 w-72 translate-x-0 shadow-xl transition-transform duration-300 ease-in-out"
            : "fixed inset-0 z-40 w-72 -translate-x-full transition-transform duration-300 ease-in-out"
          : "w-64"
      } h-screen bg-card border-l border-border flex flex-col overflow-y-auto pb-10`}
      aria-label="القائمة الجانبية"
    >
      {/* العنوان */}
      <div className="p-6 bg-gradient-to-l from-primary/5 to-transparent">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/80">
          نظام تحليل الأعمال
        </h2>
      </div>

      {/* قسم القائمة الرئيسية */}
      <nav aria-label="القائمة الرئيسية" className="animate-fade-in">
        <div className="px-4 py-2">
          <h3 className="mb-2 px-3 text-sm font-medium text-muted-foreground">القائمة الرئيسية</h3>
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>
        </div>
      </nav>

      {/* قسم التحليلات */}
      <nav aria-label="التحليلات والمؤشرات" className="animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="px-4 py-2 mt-6">
          <h3 className="mb-2 px-3 text-sm font-medium text-muted-foreground">التحليلات والمؤشرات</h3>
          <div className="space-y-1">
            {analyticsNavItems.map((item, index) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>
        </div>
      </nav>

      {/* القسم السفلي - يظهر دائماً في أسفل الشريط الجانبي */}
      <div className="px-4 py-2 mt-auto border-t border-border pt-4 animate-fade-in" style={{ animationDelay: "200ms" }}>
        <div className="space-y-1">
          {bottomNavItems.map((item) => (
            <NavItem key={item.path} item={item} />
          ))}
          
          <Button
            variant="ghost"
            className="w-full flex items-center justify-start gap-3 px-3 py-2 text-destructive hover:bg-destructive/10 transition-all duration-300"
            onClick={() => signOut()}
            aria-label="تسجيل الخروج"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
            <span>تسجيل الخروج</span>
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
