
import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, LogOut, UserCircle } from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <header className="bg-card border-b py-4 sticky top-0 z-30 w-full">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold text-gradient-primary">محلل الأعمال</Link>
        </div>

        {/* القائمة المتجاوبة للشاشات المتوسطة والكبيرة */}
        <div className="hidden md:block">
          <NavigationMenu dir="rtl">
            <NavigationMenuList className="space-x-2 space-x-reverse">
              <NavigationMenuItem>
                <Link to="/">
                  <NavigationMenuLink className={cn(
                    navigationMenuTriggerStyle(),
                    isActive("/") && "bg-accent text-accent-foreground"
                  )}>
                    الرئيسية
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/#features">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    الميزات
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/#about">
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

          {/* زر تسجيل الدخول أو قائمة المستخدم */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <UserCircle className="h-5 w-5" />
                  <span className="hidden sm:inline">{user.user_metadata?.full_name || 'مستخدم'}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>حسابك</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/dashboard" className="w-full">لوحة التحكم</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/dashboard/settings" className="w-full">الإعدادات</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-red-500 hover:text-red-600 focus:text-red-600">
                  <LogOut className="h-4 w-4 ml-2" />
                  <span>تسجيل الخروج</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link to="/auth">تسجيل الدخول</Link>
              </Button>
              <Button variant="outline" className="hidden sm:flex" asChild>
                <Link to="/auth?tab=register">إنشاء حساب</Link>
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
                  {user ? (
                    <>
                      <Link to="/dashboard" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                        لوحة التحكم
                      </Link>
                      <Link to="/dashboard/settings" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                        الإعدادات
                      </Link>
                      <button 
                        onClick={() => {
                          handleSignOut();
                          setIsMenuOpen(false);
                        }}
                        className="px-4 py-2 text-right w-full hover:bg-muted text-red-500 hover:text-red-600"
                      >
                        تسجيل الخروج
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/auth" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                        تسجيل الدخول
                      </Link>
                      <Link to="/auth?tab=register" className="px-4 py-2 hover:bg-muted" onClick={() => setIsMenuOpen(false)}>
                        إنشاء حساب
                      </Link>
                    </>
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
