
import { useState } from "react";
import { NavLink } from "react-router-dom";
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
} from "lucide-react";

const DashboardSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut } = useAuth();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // القائمة الرئيسية
  const mainNavItems = [
    { path: "/dashboard", label: "لوحة المعلومات", icon: <BarChart2 className="h-5 w-5" /> },
    { path: "/dashboard/products", label: "المنتجات", icon: <Database className="h-5 w-5" /> },
    { path: "/dashboard/market", label: "معلومات السوق", icon: <Users className="h-5 w-5" /> },
    { path: "/dashboard/financial", label: "التحليل المالي", icon: <LineChart className="h-5 w-5" /> },
  ];

  // قائمة التحليلات
  const analyticsNavItems = [
    { path: "/dashboard/marketing", label: "استراتيجية التسويق", icon: <ChartPie className="h-5 w-5" /> },
    { path: "/dashboard/parameters", label: "معلمات النشاط", icon: <Database className="h-5 w-5" /> },
    { path: "/dashboard/reports", label: "التقارير", icon: <FileBarChart className="h-5 w-5" /> },
    { path: "/dashboard/analytics", label: "التحليلات المتقدمة", icon: <ChartArea className="h-5 w-5" /> }, // إضافة صفحة التحليلات الجديدة
  ];

  // عناصر القائمة السفلية
  const bottomNavItems = [
    { path: "/dashboard/settings", label: "الإعدادات", icon: <Settings className="h-5 w-5" /> },
    { path: "/dashboard/new-business", label: "إضافة نشاط جديد", icon: <PlusCircle className="h-5 w-5" /> },
  ];

  // تطبيق الإعدادات الموحدة ل NavLink
  const NavItem = ({ item }: { item: { path: string; label: string; icon: JSX.Element } }) => (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
          isActive
            ? "bg-primary/10 text-primary"
            : "text-foreground/70 hover:bg-muted hover:text-foreground"
        }`
      }
      onClick={isMobile ? toggleSidebar : undefined}
    >
      {item.icon}
      <span>{item.label}</span>
    </NavLink>
  );

  return (
    <>
      {/* زر القائمة للشاشات الصغيرة */}
      {isMobile && (
        <Button
          variant="ghost"
          size="icon"
          className="fixed top-4 right-4 z-50 md:hidden"
          onClick={toggleSidebar}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      )}

      {/* الشريط الجانبي */}
      <aside
        className={`${
          isMobile
            ? isOpen
              ? "fixed inset-0 z-40 w-72 translate-x-0 shadow-xl transition-transform"
              : "fixed inset-0 z-40 w-72 -translate-x-full transition-transform"
            : "w-64"
        } h-screen bg-card border-l border-border flex flex-col overflow-y-auto pb-10`}
      >
        {/* زر إغلاق القائمة الجانبية على الشاشات الكبيرة */}
        {!isMobile && (
          <div className="p-4 flex justify-end">
            <Button variant="ghost" size="icon" onClick={toggleSidebar}>
              <PanelLeft className="h-5 w-5" />
            </Button>
          </div>
        )}

        {/* العنوان */}
        <div className="p-6">
          <h2 className="text-2xl font-bold tracking-tight">نظام تحليل الأعمال</h2>
        </div>

        {/* قسم القائمة الرئيسية */}
        <div className="px-4 py-2">
          <h3 className="mb-2 px-3 text-sm font-medium text-muted-foreground">القائمة الرئيسية</h3>
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>
        </div>

        {/* قسم التحليلات */}
        <div className="px-4 py-2 mt-6">
          <h3 className="mb-2 px-3 text-sm font-medium text-muted-foreground">التحليلات والمؤشرات</h3>
          <div className="space-y-1">
            {analyticsNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>
        </div>

        {/* القسم السفلي - يظهر دائماً في أسفل الشريط الجانبي */}
        <div className="px-4 py-2 mt-auto">
          <div className="space-y-1">
            {bottomNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
            
            <Button
              variant="ghost"
              className="w-full flex items-center justify-start gap-3 px-3 py-2"
              onClick={() => signOut()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>تسجيل الخروج</span>
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
