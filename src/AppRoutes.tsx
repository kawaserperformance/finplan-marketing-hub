
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { BusinessesProvider } from "@/contexts/BusinessesContext";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import DashboardLayout from "@/components/Layout/DashboardLayout";

// Pages
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Products from "@/pages/Dashboard/Products";
import Market from "@/pages/Dashboard/Market";
import Financial from "@/pages/Dashboard/Financial";
import Marketing from "@/pages/Dashboard/Marketing";
import Parameters from "@/pages/Dashboard/Parameters";
import Settings from "@/pages/Dashboard/Settings";
import NewBusiness from "@/pages/Dashboard/NewBusiness";
import Reports from "@/pages/Dashboard/Reports";
import Analytics from "@/pages/Dashboard/Analytics"; // استيراد صفحة التحليلات الجديدة
import NotFound from "@/pages/NotFound";
import Auth from "@/pages/Auth";

const AppRoutes = () => {
  return (
    <AuthProvider>
      <BusinessesProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth" element={<Auth />} />
          
          {/* Protected dashboard routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="market" element={<Market />} />
            <Route path="financial" element={<Financial />} />
            <Route path="marketing" element={<Marketing />} />
            <Route path="parameters" element={<Parameters />} />
            <Route path="reports" element={<Reports />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="new-business" element={<NewBusiness />} />
          </Route>
          
          {/* Catch all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BusinessesProvider>
    </AuthProvider>
  );
};

export default AppRoutes;
