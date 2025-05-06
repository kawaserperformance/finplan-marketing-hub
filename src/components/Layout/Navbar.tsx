
import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-card border-b py-4 sticky top-0 z-30 w-full">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="text-2xl font-bold text-gradient-primary">محلل الأعمال</div>
        </div>

        {/* القائمة المتجاوبة للشاشات المتوسطة والكبيرة */}
        <div className="hidden md:block">
          <NavigationMenu dir="rtl">
            <NavigationMenuList className="space-x-2 space-x-reverse">
              <NavigationMenuItem>
                <Link to="/" legacyBehavior passHref>
                  <NavigationMenuLink className={cn(
                    navigationMenuTriggerStyle(),
                    isActive("/") && "bg-accent text-accent-foreground"
                  )}>
                    الرئيسية
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/#features" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    الميزات
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/#about" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    حول النظام
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* زر تسجيل الدخول أو اسم المستخدم */}
          {user ? (
            <Button variant="outline" asChild>
              <Link to="/dashboard">لوحة التحكم</Link>
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link to="/login">تسجيل الدخول</Link>
              </Button>
              <Button variant="outline" className="hidden sm:flex" asChild>
                <Link to="/register">إنشاء حساب</Link>
              </Button>
            </div>
          )}

          {/* قائمة الهاتف المحمول */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="p-0">
                <SheetHeader className="border-b p-4">
                  <SheetTitle className="text-right">القائمة</SheetTitle>
                </SheetHeader>
                <div className="py-4 flex flex-col gap-1 text-right">
                  <Link to="/" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                    الرئيسية
                  </Link>
                  <Link to="/#features" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                    الميزات
                  </Link>
                  <Link to="/#about" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                    حول النظام
                  </Link>
                  {!user && (
                    <Link to="/register" className="px-4 py-2 hover:bg-muted sm:hidden" onClick={() => setIsMenuOpen(false)}>
                      إنشاء حساب
                    </Link>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
