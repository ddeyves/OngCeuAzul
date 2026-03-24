import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { UnitProvider } from "./context/UnitContext";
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
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    );
  }

  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/criancas" element={<Children />} />
        <Route path="/criancas/:id" element={<ChildDetails />} />
        <Route path="/fila" element={<Waitlist />} />
        <Route path="/social" element={<Social />} />
        <Route path="/agenda" element={<Schedule />} />
        <Route path="/clinico" element={<Clinical />} />
        <Route path="/diagnosticos" element={<Diagnoses />} />
        <Route path="/financeiro" element={<Finance />} />
        <Route path="/doacoes" element={<Donations />} />
        <Route path="/voluntarios" element={<Volunteers />} />
        <Route path="/estoque" element={<Inventory />} />
        <Route path="/relatorios" element={<Reports />} />
        <Route path="/transparencia" element={<Transparency />} />
        <Route path="/unidades" element={<Units />} />
        <Route path="/usuarios" element={<Users />} />
        <Route path="/configuracoes" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </DashboardLayout>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UnitProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </UnitProvider>
  </QueryClientProvider>
);

export default App;