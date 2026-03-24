import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { UnitProvider } from "./context/UnitContext";
import { AuthProvider, useAuth } from "./hooks/use-auth";
import Dashboard from "./pages/Dashboard";
import Children from "./pages/Children";
import ChildDetails from "./pages/ChildDetails";
import Social from "./pages/Social";
import Finance from "./pages/Finance";
import Schedule from "./pages/Schedule";
import Clinical from "./pages/Clinical";
import Diagnoses from "./pages/Diagnoses";
import Transparency from "./pages/Transparency";
import Units from "./pages/Units";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Waitlist from "./pages/Waitlist";
import Inventory from "./pages/Inventory";
import Reports from "./pages/Reports";
import Donations from "./pages/Donations";
import Volunteers from "./pages/Volunteers";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading } = useAuth();
  
  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Carregando...</div>;
  if (!session) return <Navigate to="/login" replace />;

  return <DashboardLayout>{children}</DashboardLayout>;
};

const AppContent = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/criancas" element={<ProtectedRoute><Children /></ProtectedRoute>} />
      <Route path="/criancas/:id" element={<ProtectedRoute><ChildDetails /></ProtectedRoute>} />
      <Route path="/fila" element={<ProtectedRoute><Waitlist /></ProtectedRoute>} />
      <Route path="/social" element={<ProtectedRoute><Social /></ProtectedRoute>} />
      <Route path="/agenda" element={<ProtectedRoute><Schedule /></ProtectedRoute>} />
      <Route path="/clinico" element={<ProtectedRoute><Clinical /></ProtectedRoute>} />
      <Route path="/diagnosticos" element={<ProtectedRoute><Diagnoses /></ProtectedRoute>} />
      <Route path="/financeiro" element={<ProtectedRoute><Finance /></ProtectedRoute>} />
      <Route path="/doacoes" element={<ProtectedRoute><Donations /></ProtectedRoute>} />
      <Route path="/voluntarios" element={<ProtectedRoute><Volunteers /></ProtectedRoute>} />
      <Route path="/estoque" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
      <Route path="/relatorios" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/transparencia" element={<ProtectedRoute><Transparency /></ProtectedRoute>} />
      <Route path="/unidades" element={<ProtectedRoute><Units /></ProtectedRoute>} />
      <Route path="/usuarios" element={<ProtectedRoute><Users /></ProtectedRoute>} />
      <Route path="/configuracoes" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <UnitProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </TooltipProvider>
      </UnitProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;