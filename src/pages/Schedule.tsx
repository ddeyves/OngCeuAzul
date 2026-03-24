import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, User, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const appointments = [
  { id: '1', time: '08:00', patient: 'Enzo Gabriel', professional: 'Dra. Ana (Psicologia)', status: 'Confirmado', type: 'PSICOLOGIA' },
  { id: '2', time: '09:00', patient: 'Maria Eduarda', professional: 'Dr. Marcos (Fono)', status: 'Em andamento', type: 'FONO' },
  { id: '3', time: '10:00', patient: 'João Pedro', professional: 'Dra. Julia (TO)', status: 'Aguardando', type: 'TO' },
  { id: '4', time: '11:00', patient: 'Ana Clara', professional: 'Dra. Ana (Psicologia)', status: 'Faltou', type: 'PSICOLOGIA' },
];

const Schedule = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-slate-800">Agenda Diária</h2>
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1">
            <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronLeft size={16} /></Button>
            <span className="px-4 text-sm font-medium">15 de Maio, 2024</span>
            <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight size={16} /></Button>
          </div>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={18} />
          Novo Agendamento
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {appointments.map((app) => (
          <Card key={app.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center justify-center w-20 h-20 bg-slate-50 rounded-xl border border-slate-100">
                  <Clock size={20} className="text-blue-600 mb-1" />
                  <span className="font-bold text-slate-900">{app.time}</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{app.patient}</h4>
                  <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                    <User size={14} />
                    <span>{app.professional}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Badge className={cn(
                  "px-3 py-1 rounded-full border-none",
                  app.status === 'Confirmado' ? "bg-emerald-50 text-emerald-700" :
                  app.status === 'Em andamento' ? "bg-blue-50 text-blue-700" :
                  app.status === 'Faltou' ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700"
                )}>
                  {app.status}
                </Badge>
                <Button variant="outline" size="sm">Detalhes</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Schedule;