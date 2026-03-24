import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  CalendarCheck, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Database as DatabaseIcon,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { cn } from "@/lib/utils";
import { supabase } from '@/lib/supabase';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
  <Card className="border-none shadow-sm">
    <CardContent className="p-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          <div className="flex items-center mt-2 gap-1">
            {trend === 'up' ? (
              <ArrowUpRight size={16} className="text-emerald-500" />
            ) : (
              <ArrowDownRight size={16} className="text-rose-500" />
            )}
            <span className={cn("text-xs font-medium", trend === 'up' ? "text-emerald-600" : "text-rose-600")}>
              {trendValue}
            </span>
            <span className="text-xs text-slate-400 ml-1">vs mês anterior</span>
          </div>
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'error'>('checking');

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const { error } = await supabase.from('children').select('id').limit(1);
        if (error) throw error;
        setDbStatus('connected');
      } catch (err) {
        console.error("Erro de conexão:", err);
        setDbStatus('error');
      }
    };
    checkConnection();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Visão Geral</h2>
        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border",
          dbStatus === 'connected' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
          dbStatus === 'error' ? "bg-rose-50 text-rose-700 border-rose-100" : 
          "bg-slate-50 text-slate-500 border-slate-100"
        )}>
          <DatabaseIcon size={14} />
          {dbStatus === 'connected' ? (
            <span className="flex items-center gap-1">Banco Conectado <CheckCircle2 size={12} /></span>
          ) : dbStatus === 'error' ? (
            <span className="flex items-center gap-1">Erro de Conexão <XCircle size={12} /></span>
          ) : (
            "Verificando Banco..."
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Crianças Atendidas" 
          value="124" 
          icon={Users} 
          trend="up" 
          trendValue="+12%" 
          color="bg-blue-500"
        />
        <StatCard 
          title="Atendimentos/Mês" 
          value="842" 
          icon={CalendarCheck} 
          trend="up" 
          trendValue="+5%" 
          color="bg-indigo-500"
        />
        <StatCard 
          title="Receita Mensal" 
          value="R$ 45.200" 
          icon={TrendingUp} 
          trend="down" 
          trendValue="-2%" 
          color="bg-emerald-500"
        />
        <StatCard 
          title="Pendências" 
          value="18" 
          icon={AlertCircle} 
          trend="up" 
          trendValue="+3" 
          color="bg-amber-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">Evolução de Atendimentos</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="atendimentos" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">Atividades Recentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { user: 'Dra. Ana', action: 'evoluiu prontuário de', target: 'Enzo Gabriel', time: '10 min atrás' },
              { user: 'Ricardo', action: 'registrou doação de', target: 'R$ 500,00', time: '45 min atrás' },
              { user: 'Dr. Marcos', action: 'marcou sessão com', target: 'Maria Eduarda', time: '2 horas atrás' },
              { user: 'Sistema', action: 'gerou relatório de', target: 'Transparência', time: '5 horas atrás' },
            ].map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0">
                  {item.user.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-slate-600">
                    <span className="font-bold text-slate-900">{item.user}</span> {item.action} <span className="font-medium text-blue-600">{item.target}</span>
                  </p>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                    <Clock size={10} />
                    {item.time}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const data = [
  { name: 'Jan', atendimentos: 400 },
  { name: 'Fev', atendimentos: 300 },
  { name: 'Mar', atendimentos: 200 },
  { name: 'Abr', atendimentos: 278 },
  { name: 'Mai', atendimentos: 189 },
  { name: 'Jun', atendimentos: 239 },
];

export default Dashboard;