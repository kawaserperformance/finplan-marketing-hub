
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import DashboardTopNav from './DashboardTopNav';
import DashboardSidebar from './DashboardSidebar';
import { Button } from '@/components/ui/button';
import { Menu, PanelLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardTopNav />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div 
          className={`
            ${isMobile ? 'fixed z-40 top-0 bottom-0 transition-all duration-300' : 'relative'}
            ${isSidebarOpen ? 'translate-x-0' : isMobile ? '-translate-x-full' : 'w-0 lg:w-64'}
          `}
        >
          <DashboardSidebar />
        </div>
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6 max-w-7xl mx-auto w-full">
          {/* Sidebar Toggle Button */}
          <div className={`${isMobile ? 'block mb-4' : 'hidden lg:hidden'}`}>
            <Button variant="outline" size="icon" onClick={toggleSidebar}>
              {isSidebarOpen ? <PanelLeft size={20} /> : <Menu size={20} />}
            </Button>
          </div>
          
          {/* Page Content */}
          <div className="pt-2">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
