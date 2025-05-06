import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/Theme/theme-provider";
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
import NotFound from "@/pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: "products", element: <Products /> },
      { path: "market", element: <Market /> },
      { path: "financial", element: <Financial /> },
      { path: "marketing", element: <Marketing /> },
      { path: "parameters", element: <Parameters /> },
      { path: "reports", element: <Reports /> }, // إضافة مسار صفحة التقارير
      { path: "settings", element: <Settings /> },
      { path: "new-business", element: <NewBusiness /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <AuthProvider>
        <BusinessesProvider>
          <RouterProvider router={router} />
          <Toaster position="top-center" richColors closeButton />
        </BusinessesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
