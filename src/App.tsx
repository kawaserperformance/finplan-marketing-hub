
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import AppRoutes from './AppRoutes';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <TooltipProvider>
        <AppRoutes />
        <Toaster />
      </TooltipProvider>
    </Provider>
  );
}

export default App;
