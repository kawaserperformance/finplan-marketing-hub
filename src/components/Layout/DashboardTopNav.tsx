
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  BarChart2,
  FileBarChart,
  LineChart,
  ChartPie,
  ChartArea,
  Settings,
  Users,
  Database,
  PlusCircle
} from "lucide-react";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import DesktopNav from "./TopNav/DesktopNav";
import MobileNav from "./TopNav/MobileNav";
import UserMenu from "./TopNav/UserMenu";

const DashboardTopNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // القائمة الرئيسية
  const mainNavItems = [
    { path: "/dashboard", label: "لوحة المعلومات", icon: <BarChart2 className="h-5 w-5" /> },
    { path: "/dashboard/products", label: "المنتجات", icon: <Database className="h-5 w-5" /> },
    { path: "/dashboard/market", label: "معلومات السوق", icon: <Users className="h-5 w-5" /> },
    { path: "/dashboard/financial", label: "التحليل المالي", icon: <LineChart className="h-5 w-5" /> },
    { path: "/dashboard/marketing", label: "استراتيجية التسويق", icon: <ChartPie className="h-5 w-5" /> },
    { path: "/dashboard/parameters", label: "معلمات النشاط", icon: <Database className="h-5 w-5" /> },
    { path: "/dashboard/reports", label: "التقارير", icon: <FileBarChart className="h-5 w-5" /> },
    { path: "/dashboard/analytics", label: "التحليلات", icon: <ChartArea className="h-5 w-5" /> },
  ];

  // عناصر القائمة الثانوية
  const secondaryNavItems = [
    { path: "/dashboard/settings", label: "الإعدادات", icon: <Settings className="h-5 w-5" /> },
    { path: "/dashboard/new-business", label: "إضافة نشاط", icon: <PlusCircle className="h-5 w-5" /> },
  ];

  return (
    <header className="sticky top-0 z-10 bg-card shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* الشعار والعنوان */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-primary">نظام تحليل الأعمال</h1>
          </div>

          {/* شريط التنقل للشاشات المتوسطة والكبيرة */}
          <DesktopNav 
            mainNavItems={mainNavItems} 
            secondaryNavItems={secondaryNavItems} 
          />

          {/* الإجراءات على اليمين */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {/* معلومات المستخدم */}
            <UserMenu user={user} handleSignOut={handleSignOut} />

            {/* قائمة الهاتف المحمول */}
            <MobileNav
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
              mainNavItems={mainNavItems}
              secondaryNavItems={secondaryNavItems}
              handleSignOut={handleSignOut}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardTopNav;
