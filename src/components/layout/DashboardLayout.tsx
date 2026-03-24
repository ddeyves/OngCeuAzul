import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  HeartPulse, 
  DollarSign, 
  FileText, 
  Settings, 
  Menu, 
  X,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Crianças', path: '/criancas' },
  { icon: Calendar, label: 'Agenda', path: '/agenda' },
  { icon: HeartPulse, label: 'Clínico', path: '/clinico' },
  { icon: DollarSign, label: 'Financeiro', path: '/financeiro' },
  { icon: ShieldCheck, label: 'Transparência', path: '/transparencia' },
  { icon: Building2, label: 'Unidades', path: '/unidades' },
  { icon: Settings, label: 'Configurações', path: '/configuracoes' },
];

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            CA
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-slate-800 text-lg tracking-tight">Céu Azul</span>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 h-11 rounded-lg",
                  location.pathname === item.path 
                    ? "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700" 
                    : "text-slate-500 hover:bg-slate-100"
                )}
              >
                <item.icon size={20} />
                {isSidebarOpen && <span>{item.label}</span>}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-slate-500"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            {isSidebarOpen && <span>Recolher</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h1 className="text-xl font-semibold text-slate-800">
            {menuItems.find(i => i.path === location.pathname)?.label || 'Sistema'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900">Dr. Ricardo Silva</p>
              <p className="text-xs text-slate-500">Gestor de Unidade</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm" />
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};