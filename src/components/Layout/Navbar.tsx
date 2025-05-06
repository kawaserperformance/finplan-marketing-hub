
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <header className="bg-background border-b py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold">محلل الأعمال</div>
        <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
          <a href="/" className="text-foreground font-medium">الرئيسية</a>
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">الميزات</a>
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">حول النظام</a>
        </nav>
        <div className="flex items-center gap-4">
          <Button>تسجيل الدخول</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
