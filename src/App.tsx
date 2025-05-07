import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/contexts/ThemeContext"; // Keep only our custom ThemeProvider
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
    <ThemeProvider>
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors closeButton />
    </ThemeProvider>
  );
}

export default App;
