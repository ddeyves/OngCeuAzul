import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Children from "./pages/Children";
import Finance from "./pages/Finance";
import Schedule from "./pages/Schedule";
import Clinical from "./pages/Clinical";
import Transparency from "./pages/Transparency";
import Units from "./pages/Units";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/criancas" element={<Children />} />
            <Route path="/agenda" element={<Schedule />} />
            <Route path="/clinico" element={<Clinical />} />
            <Route path="/financeiro" element={<Finance />} />
            <Route path="/transparencia" element={<Transparency />} />
            <Route path="/unidades" element={<Units />} />
            <Route path="/configuracoes" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;