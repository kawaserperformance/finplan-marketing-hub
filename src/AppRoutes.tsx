
import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { BusinessesProvider } from "@/contexts/BusinessesContext";
import { CurrencyProvider } from "@/contexts/CurrencyProvider";
import { ParametersProvider } from "@/contexts/ParametersContext";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import DashboardLayout from "@/components/Layout/DashboardLayout";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

// Eagerly loaded pages
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import NotFound from "@/pages/NotFound";

// Lazily loaded pages
const Dashboard = lazy(() => import("@/pages/Dashboard/Dashboard"));
const Products = lazy(() => import("@/pages/Dashboard/Products"));
const Market = lazy(() => import("@/pages/Dashboard/Market"));
const Financial = lazy(() => import("@/pages/Dashboard/Financial"));
const Marketing = lazy(() => import("@/pages/Dashboard/Marketing"));
const ParameterAnalytics = lazy(() => import("@/pages/Dashboard/ParameterAnalytics"));
const BreakEvenAnalysis = lazy(() => import("@/pages/Dashboard/BreakEvenAnalysis"));
const Settings = lazy(() => import("@/pages/Dashboard/Settings"));
const NewBusiness = lazy(() => import("@/pages/Dashboard/NewBusiness"));
const Reports = lazy(() => import("@/pages/Dashboard/Reports"));
const Analytics = lazy(() => import("@/pages/Dashboard/Analytics"));
const Tools = lazy(() => import("@/pages/Dashboard/Tools"));
const Auth = lazy(() => import("@/pages/Auth"));

// Loading fallback component
const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <LoadingSpinner size="large" />
  </div>
);

const AppRoutes = () => {
  return (
    <AuthProvider>
      <BusinessesProvider>
        <CurrencyProvider>
          <ParametersProvider>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/auth" 
                element={
                  <Suspense fallback={<PageLoading />}>
                    <Auth />
                  </Suspense>
                } 
              />
              
              {/* Protected dashboard routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
                <Route index element={
                  <Suspense fallback={<PageLoading />}>
                    <Dashboard />
                  </Suspense>
                } />
                <Route path="products" element={
                  <Suspense fallback={<PageLoading />}>
                    <Products />
                  </Suspense>
                } />
                <Route path="market" element={
                  <Suspense fallback={<PageLoading />}>
                    <Market />
                  </Suspense>
                } />
                <Route path="financial" element={
                  <Suspense fallback={<PageLoading />}>
                    <Financial />
                  </Suspense>
                } />
                <Route path="marketing" element={
                  <Suspense fallback={<PageLoading />}>
                    <Marketing />
                  </Suspense>
                } />
                <Route path="parameter-analytics" element={
                  <Suspense fallback={<PageLoading />}>
                    <ParameterAnalytics />
                  </Suspense>
                } />
                <Route path="breakeven" element={
                  <Suspense fallback={<PageLoading />}>
                    <BreakEvenAnalysis />
                  </Suspense>
                } />
                <Route path="reports" element={
                  <Suspense fallback={<PageLoading />}>
                    <Reports />
                  </Suspense>
                } />
                <Route path="analytics" element={
                  <Suspense fallback={<PageLoading />}>
                    <Analytics />
                  </Suspense>
                } />
                <Route path="tools" element={
                  <Suspense fallback={<PageLoading />}>
                    <Tools />
                  </Suspense>
                } />
                <Route path="settings" element={
                  <Suspense fallback={<PageLoading />}>
                    <Settings />
                  </Suspense>
                } />
                <Route path="new-business" element={
                  <Suspense fallback={<PageLoading />}>
                    <NewBusiness />
                  </Suspense>
                } />
              </Route>
              
              {/* Catch all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ParametersProvider>
        </CurrencyProvider>
      </BusinessesProvider>
    </AuthProvider>
  );
};

export default AppRoutes;
