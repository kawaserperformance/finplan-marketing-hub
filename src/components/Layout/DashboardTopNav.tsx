
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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
  PlusCircle,
  Package,
  Bell,
  LayoutDashboard,
  Search
} from "lucide-react";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import DesktopNav from "./TopNav/DesktopNav";
import MobileNav from "./TopNav/MobileNav";
import UserMenu from "./TopNav/UserMenu";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

const DashboardTopNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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
    { path: "/dashboard", label: "لوحة المعلومات", icon: <LayoutDashboard className="h-5 w-5" /> },
    { path: "/dashboard/products", label: "المنتجات", icon: <Package className="h-5 w-5" /> },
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
    <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg shadow-sm border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* الشعار والعنوان */}
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center hover:opacity-80 transition-opacity">
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary to-primary/70">نظام تحليل الأعمال</h1>
            </Link>
          </div>

          {/* شريط التنقل للشاشات المتوسطة والكبيرة */}
          <DesktopNav 
            mainNavItems={mainNavItems} 
            secondaryNavItems={secondaryNavItems} 
          />

          {/* الإجراءات على اليمين */}
          <div className="flex items-center gap-2">
            {!isMobile && (
              <div className={`transition-all duration-300 ${isSearchOpen ? 'w-60' : 'w-10'}`}>
                <div className="relative">
                  {isSearchOpen ? (
                    <Input 
                      placeholder="البحث..." 
                      className="pr-9"
                      autoFocus
                      onBlur={() => setIsSearchOpen(false)}
                    />
                  ) : (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => setIsSearchOpen(true)}
                            className="rounded-full hover:bg-muted transition-all duration-300"
                          >
                            <Search className="h-5 w-5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>بحث</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                  {isSearchOpen && (
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  )}
                </div>
              </div>
            )}

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full relative hover:bg-muted transition-all duration-300">
                    <Bell className="h-5 w-5" />
                    <Badge className="absolute -top-1 -left-1 h-5 w-5 p-0 flex items-center justify-center bg-primary text-xs">2</Badge>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>الإشعارات</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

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
