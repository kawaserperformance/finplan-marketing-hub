
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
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
  Settings,
  Users,
  Database,
  PlusCircle,
  LogOut
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const DashboardTopNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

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

  // تطبيق الإعدادات الموحدة ل NavLink
  const NavItem = ({ item }: { item: { path: string; label: string; icon: JSX.Element } }) => (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
          isActive
            ? "bg-primary/10 text-primary"
            : "text-foreground/70 hover:bg-muted hover:text-foreground"
        }`
      }
      onClick={isMobile ? toggleMenu : undefined}
    >
      {item.icon}
      <span>{item.label}</span>
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-10 bg-card shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* الشعار والعنوان */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-primary">نظام تحليل الأعمال</h1>
          </div>

          {/* شريط التنقل للشاشات المتوسطة والكبيرة */}
          <nav className="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
            <div className="flex border rounded-lg p-1 gap-1 bg-muted/50">
              {mainNavItems.slice(0, 5).map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-md text-sm flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`
                  }
                  title={item.label}
                >
                  {item.icon}
                  <span className="hidden lg:inline">{item.label}</span>
                </NavLink>
              ))}
              
              {/* قائمة منسدلة للعناصر المتبقية */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="px-2">
                    <Menu className="h-4 w-4" />
                    <span className="sr-only">المزيد من الخيارات</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>صفحات إضافية</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {mainNavItems.slice(5).map((item) => (
                    <DropdownMenuItem key={item.path} asChild>
                      <NavLink to={item.path} className="w-full flex items-center gap-2">
                        {item.icon}
                        <span>{item.label}</span>
                      </NavLink>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  {secondaryNavItems.map((item) => (
                    <DropdownMenuItem key={item.path} asChild>
                      <NavLink to={item.path} className="w-full flex items-center gap-2">
                        {item.icon}
                        <span>{item.label}</span>
                      </NavLink>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>

          {/* الإجراءات على اليمين */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {/* معلومات المستخدم */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 text-sm">
                  {user?.user_metadata?.name || 'المستخدم'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>حسابك</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <NavLink to="/dashboard/settings">الإعدادات</NavLink>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive hover:text-destructive flex items-center gap-2">
                  <LogOut className="h-4 w-4" />
                  <span>تسجيل الخروج</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* قائمة الهاتف المحمول */}
            <div className="md:hidden">
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="p-0">
                  <SheetHeader className="border-b p-4">
                    <SheetTitle className="text-right">القائمة</SheetTitle>
                  </SheetHeader>
                  <div className="py-4 flex flex-col gap-1 px-2">
                    {mainNavItems.map((item) => (
                      <NavItem key={item.path} item={item} />
                    ))}
                    <div className="h-px bg-border my-2" />
                    {secondaryNavItems.map((item) => (
                      <NavItem key={item.path} item={item} />
                    ))}
                    <Button
                      variant="ghost"
                      className="w-full flex items-center justify-start gap-3 px-3 py-2 text-destructive hover:bg-destructive/10"
                      onClick={handleSignOut}
                    >
                      <LogOut className="h-5 w-5" />
                      <span>تسجيل الخروج</span>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardTopNav;
