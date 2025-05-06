
import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";
import { ThemeProvider as NextThemesProvider } from "@/components/Theme/theme-provider";
import { ThemeProvider } from "@/contexts/ThemeContext"; // استيراد ThemeProvider من المسار الصحيح
import AppRoutes from "./AppRoutes";

function App() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  const router = createBrowserRouter([
    {
      path: "*",
      element: <AppRoutes />,
    },
  ]);

  return (
    <NextThemesProvider defaultTheme="light" storageKey="vite-ui-theme">
      <ThemeProvider> {/* إضافة ThemeProvider من ThemeContext */}
        <RouterProvider router={router} />
        <Toaster position="top-center" richColors closeButton />
      </ThemeProvider>
    </NextThemesProvider>
  );
}

export default App;
