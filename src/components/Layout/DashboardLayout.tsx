
import { ReactNode, useState } from 'react';
import DashboardSidebar from './DashboardSidebar';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";
import { useIsMobile } from '@/hooks/use-mobile';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* الشريط الجانبي للشاشات الكبيرة */}
      {!isMobile && <DashboardSidebar />}
      
      {/* الشريط الجانبي للهواتف */}
      {isMobile && (
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-4 right-4 z-50"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">القائمة</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="p-0 w-64">
            <DashboardSidebar />
          </SheetContent>
        </Sheet>
      )}

      {/* المحتوى الرئيسي */}
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="container p-6">
          {isMobile && <div className="h-10 mb-6" />}
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
