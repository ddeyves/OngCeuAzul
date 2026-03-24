import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Mail, 
  Clock,
  Star,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import VolunteerForm from '@/components/volunteers/VolunteerForm';

const volunteers = [
  { id: '1', name: 'Roberto Almeida', role: 'Eventos', status: 'Ativo', hours: '45h', rating: 5 },
  { id: '2', name: 'Luciana Costa', role: 'Apoio Clínico', status: 'Ativo', hours: '120h', rating: 5 },
  { id: '3', name: 'Felipe Melo', role: 'Administrativo', status: 'Em Treinamento', hours: '8h', rating: 4 },
];

const Volunteers = () => {
  const [view, setView] = useState<'list' | 'add'>('list');

  if (view === 'add') {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setView('list')} className="gap-2">
          <ArrowLeft size={18} /> Voltar para Voluntários
        </Button>
        <VolunteerForm onSuccess={() => setView('list')} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Corpo de Voluntários</h2>
          <p className="text-sm text-slate-500">Gerencie as pessoas que doam seu tempo para a causa.</p>
        </div>
        <Button onClick={() => setView('add')} className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={18} /> Novo Voluntário
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {volunteers.map((v) => (
          <Card key={v.id} className="border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg">
                  {v.name.charAt(0)}
                </div>
                <Badge className={v.status === 'Ativo' ? "bg-emerald-50 text-emerald-700 border-none" : "bg-amber-50 text-amber-700 border-none"}>
                  {v.status}
                </Badge>
              </div>
              <h4 className="font-bold text-slate-900 text-lg">{v.name}</h4>
              <p className="text-sm text-blue-600 font-medium mb-4">{v.role}</p>
              
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100 mb-4">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-slate-400" />
                  <span className="text-sm font-bold text-slate-700">{v.hours}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-slate-700">{v.rating}.0</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2"><Mail size={14} /> Contato</Button>
                <Button variant="outline" size="sm" className="flex-1 gap-2"><CheckCircle2 size={14} /> Horas</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Volunteers;