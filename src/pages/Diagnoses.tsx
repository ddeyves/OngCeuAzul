import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Plus, Search, Info } from 'lucide-react';

const diagnoses = [
  { id: '1', name: 'TEA - Transtorno do Espectro Autista', cid: 'F84.0', description: 'Transtorno do desenvolvimento neurológico caracterizado por dificuldades na comunicação e interação social.' },
  { id: '2', name: 'TOD - Transtorno Opositivo Desafiador', cid: 'F91.3', description: 'Padrão persistente de humor irritável, comportamento desafiador e vingativo.' },
  { id: '3', name: 'TDAH - Transtorno de Déficit de Atenção', cid: 'F90.0', description: 'Dificuldade em manter o foco, hiperatividade e comportamento impulsivo.' },
];

const Diagnoses = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Catálogo de Diagnósticos</h2>
          <p className="text-sm text-slate-500">Gerencie as condições e CIDs utilizados nos prontuários.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={18} /> Novo Diagnóstico
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {diagnoses.map((diag) => (
          <Card key={diag.id} className="border-none shadow-sm hover:shadow-md transition-all">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge className="bg-blue-50 text-blue-700 border-none">{diag.cid}</Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Info size={16} /></Button>
              </div>
              <CardTitle className="text-lg font-bold text-slate-900 mt-2">{diag.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                {diag.description}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-xs text-slate-400 font-medium">12 crianças vinculadas</span>
                <Button variant="ghost" size="sm" className="text-blue-600">Ver Pacientes</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Diagnoses;