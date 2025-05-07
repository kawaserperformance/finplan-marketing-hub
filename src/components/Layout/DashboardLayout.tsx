
import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import DashboardTopNav from './DashboardTopNav';
import DashboardSidebar from './DashboardSidebar';
import Footer from './Footer';
import { Button } from '@/components/ui/button';
import { Menu, PanelLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isMobile = useIsMobile();
  
  // إغلاق القائمة الجانبية تلقائيًا عند التنقل في الأجهزة المحمولة
  useEffect(() => {
    if (isMobile && isSidebarOpen) {
      setIsSidebarOpen(false);
    }
  }, [window.location.pathname, isMobile]);

  // إغلاق القائمة الجانبية عند النقر خارجها في الأجهزة المحمولة
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('dashboard-sidebar');
      const toggleButton = document.getElementById('sidebar-toggle');
      
      if (isMobile && isSidebarOpen && sidebar && !sidebar.contains(event.target as Node) && 
          toggleButton && !toggleButton.contains(event.target as Node)) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSidebarOpen, isMobile]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardTopNav />
      
      <div className="flex flex-1 overflow-hidden">
        {/* خلفية معتمة عند فتح القائمة الجانبية في الأجهزة المحمولة */}
        <AnimatePresence>
          {isMobile && isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}
        </AnimatePresence>
        
        {/* Sidebar */}
        <div 
          id="dashboard-sidebar"
          className={`
            ${isMobile ? 'fixed z-40 top-0 bottom-0 transition-all duration-300 ease-in-out' : 'relative'}
            ${isSidebarOpen ? 'translate-x-0 shadow-xl' : isMobile ? '-translate-x-full' : 'w-0 lg:w-64'}
          `}
        >
          <DashboardSidebar />
        </div>
        
        {/* Main Content */}
        <motion.main 
          className="flex-1 overflow-auto p-3 md:p-6 w-full max-w-7xl mx-auto flex flex-col"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Sidebar Toggle Button */}
          <div className="mb-4">
            <Button 
              id="sidebar-toggle"
              variant="outline" 
              size="icon" 
              onClick={toggleSidebar}
              className="block lg:hidden hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="Toggle sidebar"
            >
              {isSidebarOpen ? <PanelLeft size={18} /> : <Menu size={18} />}
              <span className="sr-only">القائمة</span>
            </Button>
          </div>
          
          {/* Page Content */}
          <div className="pt-1 pb-10 flex-grow">
            <Outlet />
          </div>
          
          <Footer />
        </motion.main>
      </div>
      
      {/* Toaster for notifications */}
      <Toaster 
        position="top-center" 
        richColors 
        closeButton 
        toastOptions={{
          className: "font-rubik rtl",
          style: { 
            fontFamily: 'Rubik, sans-serif',
            direction: 'rtl',
            zIndex: 9999
          }
        }} 
      />
    </div>
  );
};

export default DashboardLayout;
