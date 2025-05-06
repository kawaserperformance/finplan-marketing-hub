
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Index from './pages/Index'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard/Dashboard'
import NewBusiness from './pages/Dashboard/NewBusiness'
import Products from './pages/Dashboard/Products'
import Market from './pages/Dashboard/Market'
import Financial from './pages/Dashboard/Financial'
import Marketing from './pages/Dashboard/Marketing'
import Parameters from './pages/Dashboard/Parameters'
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

              <Route path="/dashboard/products" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Products />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/dashboard/market" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Market />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/dashboard/financial" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Financial />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/dashboard/marketing" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Marketing />
                  </DashboardLayout>
                </ProtectedRoute>
              } />

              <Route path="/dashboard/parameters" element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Parameters />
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
