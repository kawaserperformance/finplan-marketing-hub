
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import DashboardTopNav from './DashboardTopNav';
import Footer from './Footer';
import { Toaster } from 'sonner';
import { motion } from 'framer-motion';

const DashboardLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardTopNav />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Main Content */}
        <motion.main 
          className="flex-1 overflow-auto p-3 md:p-6 w-full max-w-7xl mx-auto flex flex-col"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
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
