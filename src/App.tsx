
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Index from './pages/Index'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard/Dashboard'
import NewBusiness from './pages/Dashboard/NewBusiness'
import NotFound from './pages/NotFound'
import { Toaster } from "sonner"
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/Auth/ProtectedRoute'
import DashboardLayout from './components/Layout/DashboardLayout'
import { ThemeProvider } from './contexts/ThemeContext'

function App() {
  return (
    <div className="min-h-screen font-rubik" dir="rtl">
      <ThemeProvider>
        <Router>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              
              {/* محمي بالمصادقة */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Dashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              } />
              
              <Route path="/dashboard/new-business" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <NewBusiness />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </Router>
        <Toaster position="top-center" richColors />
      </ThemeProvider>
    </div>
  )
}

export default App
