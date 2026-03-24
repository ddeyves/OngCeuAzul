import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  DollarSign, 
  Package, 
  Plus, 
  ArrowUpRight,
  Gift,
  ArrowLeft
} from 'lucide-react';
import { cn } from "@/lib/utils";
import DonationForm from '@/components/donations/DonationForm';

const donations = [
  { id: '1', donor: 'Empresa XPTO', type: 'FINANCEIRA', value: 'R$ 5.000,00', date: '15/05/2024', status: 'Confirmado' },
  { id: '2', donor: 'Maria Silva', type: 'MATERIAL', item: '10 pacotes de fraldas', date: '14/05/2024', status: 'Recebido' },
  { id: '3', donor: 'João Santos', type: 'FINANCEIRA', value: 'R$ 200,00', date: '12/05/2024', status: 'Pendente' },
];

const Donations = () => {
  const [view, setView] = useState<'list' | 'add'>('list');
  const [initialType, setInitialType] = useState<'FINANCIAL' | 'MATERIAL'>('FINANCIAL');

  const handleAdd = (type: 'FINANCIAL' | 'MATERIAL') => {
    setInitialType(type);
    setView('add');
  };

  if (view === 'add') {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setView('list')} className="gap-2">
          <ArrowLeft size={18} /> Voltar para Doações
        </Button>
        <DonationForm onSuccess={() => setView('list')} initialType={initialType} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Gestão de Doações</h2>
          <p className="text-sm text-slate-500">Acompanhe as contribuições financeiras e materiais da comunidade.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => handleAdd('MATERIAL')}>
            <Gift size={18} /> Nova Doação Material
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2" onClick={() => handleAdd('FINANCIAL')}>
            <Plus size={18} /> Nova Doação Financeira
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-emerald-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-600 rounded-xl text-white">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-emerald-600 text-xs font-bold uppercase">Arrecadado (Mês)</p>
              <h3 className="text-2xl font-bold text-slate-900">R$ 12.450</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-blue-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-600 rounded-xl text-white">
              <Package size={24} />
            </div>
            <div>
              <p className="text-blue-600 text-xs font-bold uppercase">Itens Recebidos</p>
              <h3 className="text-2xl font-bold text-slate-900">84</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-rose-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-rose-600 rounded-xl text-white">
              <Heart size={24} />
            </div>
            <div>
              <p className="text-rose-600 text-xs font-bold uppercase">Novos Doadores</p>
              <h3 className="text-2xl font-bold text-slate-900">+12</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Histórico Recente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {donations.map((d) => (
              <div key={d.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-2 rounded-lg",
                    d.type === 'FINANCEIRA' ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
                  )}>
                    {d.type === 'FINANCEIRA' ? <DollarSign size={20} /> : <Package size={20} />}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{d.donor}</p>
                    <p className="text-xs text-slate-500">{d.type === 'FINANCEIRA' ? d.value : d.item}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-slate-400 uppercase font-bold">Data</p>
                    <p className="text-sm font-medium text-slate-700">{d.date}</p>
                  </div>
                  <Badge className={cn(
                    "border-none",
                    d.status === 'Confirmado' || d.status === 'Recebido' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  )}>
                    {d.status}
                  </Badge>
                  <Button variant="ghost" size="icon"><ArrowUpRight size={18} /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Donations;