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
  ShieldCheck,
  Users2,
  UserCog,
  Stethoscope,
  Bell,
  Search,
  ListOrdered,
  Package,
  BarChart3,
  ChevronDown
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Crianças', path: '/criancas' },
  { icon: ListOrdered, label: 'Fila de Espera', path: '/fila' },
  { icon: Users2, label: 'Famílias', path: '/social' },
  { icon: Calendar, label: 'Agenda', path: '/agenda' },
  { icon: HeartPulse, label: 'Clínico', path: '/clinico' },
  { icon: Stethoscope, label: 'Diagnósticos', path: '/diagnosticos' },
  { icon: DollarSign, label: 'Financeiro', path: '/financeiro' },
  { icon: Package, label: 'Estoque', path: '/estoque' },
  { icon: BarChart3, label: 'Relatórios', path: '/relatorios' },
  { icon: ShieldCheck, label: 'Transparência', path: '/transparencia' },
  { icon: Building2, label: 'Unidades', path: '/unidades' },
  { icon: UserCog, label: 'Usuários', path: '/usuarios' },
  { icon: Settings, label: 'Configurações', path: '/configuracoes' },
];

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState("all");
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col sticky top-0 h-screen z-30",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0">
            CA
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-slate-800 text-lg tracking-tight truncate">Céu Azul</span>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 h-10 rounded-lg px-3",
                  location.pathname === item.path 
                    ? "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700" 
                    : "text-slate-500 hover:bg-slate-100"
                )}
              >
                <item.icon size={18} className="shrink-0" />
                {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-slate-500 h-10"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
            {isSidebarOpen && <span className="text-sm">Recolher</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2 min-w-[200px]">
              <Building2 size={18} className="text-slate-400" />
              <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                <SelectTrigger className="border-none bg-slate-50 h-9 focus:ring-0 font-medium text-slate-700">
                  <SelectValue placeholder="Selecionar Unidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Unidades</SelectItem>
                  <SelectItem value="central">Unidade Central</SelectItem>
                  <SelectItem value="norte">Unidade Norte</SelectItem>
                  <SelectItem value="sul">Unidade Sul</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="h-6 w-px bg-slate-200 hidden md:block" />

            <div className="relative max-w-xs w-full hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Busca rápida..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-slate-500">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0">
                <DropdownMenuLabel className="p-4 border-b">Notificações</DropdownMenuLabel>
                <div className="max-h-80 overflow-y-auto">
                  <div className="p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-100">
                    <p className="text-sm font-bold text-slate-900">Documento Pendente</p>
                    <p className="text-xs text-slate-500 mt-1">O laudo de Enzo Gabriel vence em 5 dias.</p>
                  </div>
                  <div className="p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-100">
                    <p className="text-sm font-bold text-slate-900">Novo Agendamento</p>
                    <p className="text-xs text-slate-500 mt-1">Dra. Ana marcou uma nova sessão para amanhã.</p>
                  </div>
                </div>
                <Button variant="ghost" className="w-full text-xs text-blue-600 py-3">Ver todas</Button>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="h-8 w-px bg-slate-200 mx-2" />

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Dr. Ricardo Silva</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Gestor de Unidade</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white shadow-sm flex items-center justify-center text-blue-600 font-bold">
                RS
              </div>
            </div>
          </div>
        </header>
        
        <div className="flex-1 p-8">
          {children}
        </div>
      </main>
    </div>
  );
};