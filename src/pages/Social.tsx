import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Plus, 
  Home, 
  Users2, 
  Heart, 
  MapPin,
  Phone,
  Calendar,
  FileText,
  ArrowLeft
} from 'lucide-react';
import FamilyForm from '@/components/social/FamilyForm';

const families = [
  { 
    id: '1', 
    responsible: 'Carla Oliveira', 
    children: ['Enzo Gabriel'], 
    income: 'R$ 2.400', 
    status: 'Vulnerável',
    lastVisit: '10/05/2024',
    benefits: ['BPC', 'Bolsa Família']
  },
  { 
    id: '2', 
    responsible: 'Marcos Santos', 
    children: ['Maria Eduarda'], 
    income: 'R$ 3.800', 
    status: 'Estável',
    lastVisit: '02/05/2024',
    benefits: ['Nenhum']
  },
];

const Social = () => {
  const [isAdding, setIsAdding] = useState(false);

  if (isAdding) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setIsAdding(false)} className="gap-2">
          <ArrowLeft size={18} /> Voltar para Lista
        </Button>
        <FamilyForm onSuccess={() => setIsAdding(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Gestão Social</h2>
          <p className="text-sm text-slate-500">Acompanhamento socioeconômico das famílias atendidas.</p>
        </div>
        <Button onClick={() => setIsAdding(true)} className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={18} /> Nova Família
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-indigo-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-xl text-white">
              <Home size={24} />
            </div>
            <div>
              <p className="text-indigo-600 text-xs font-bold uppercase">Visitas este mês</p>
              <h3 className="text-2xl font-bold text-slate-900">24</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-rose-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-rose-600 rounded-xl text-white">
              <Heart size={24} />
            </div>
            <div>
              <p className="text-rose-600 text-xs font-bold uppercase">Famílias em Risco</p>
              <h3 className="text-2xl font-bold text-slate-900">08</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-emerald-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-600 rounded-xl text-white">
              <Users2 size={24} />
            </div>
            <div>
              <p className="text-emerald-600 text-xs font-bold uppercase">Total Assistidos</p>
              <h3 className="text-2xl font-bold text-slate-900">112</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {families.map((family) => (
          <Card key={family.id} className="border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold">
                    {family.responsible.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{family.responsible}</h4>
                    <p className="text-sm text-slate-500">Filhos: {family.children.join(', ')}</p>
                  </div>
                </div>
                <Badge className={family.status === 'Vulnerável' ? "bg-rose-50 text-rose-700 border-none" : "bg-emerald-50 text-emerald-700 border-none"}>
                  {family.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Renda Familiar</p>
                  <p className="text-sm font-medium text-slate-700">{family.income}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Última Visita</p>
                  <p className="text-sm font-medium text-slate-700">{family.lastVisit}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {family.benefits.map(b => (
                  <Badge key={b} variant="outline" className="text-[10px] border-slate-200">{b}</Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2"><Calendar size={14} /> Agendar Visita</Button>
                <Button variant="outline" size="sm" className="flex-1 gap-2"><FileText size={14} /> Relatório Social</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Social;