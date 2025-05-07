
import { Outlet } from 'react-router-dom';
import DashboardTopNav from './DashboardTopNav';

const DashboardLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <DashboardTopNav />
      <main className="flex-1 p-4 md:p-6 container mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
