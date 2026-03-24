import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, History, Activity, MessageSquare } from 'lucide-react';

const evolutions = [
  { id: '1', date: '14/05/2024', professional: 'Dra. Ana Paula', type: 'Psicologia', note: 'Criança apresentou boa interação social hoje. Trabalhamos contato visual através de jogos lúdicos.' },
  { id: '2', date: '12/05/2024', professional: 'Dr. Marcos Silva', type: 'Fonoaudiologia', note: 'Evolução na articulação de fonemas bilabiais. Responsáveis relatam melhora na comunicação em casa.' },
  { id: '3', date: '10/05/2024', professional: 'Dra. Julia Costa', type: 'Terapia Ocupacional', note: 'Foco em integração sensorial. Reação positiva a texturas diversas.' },
];

const Clinical = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold text-slate-800">Linha do Tempo de Evolução</CardTitle>
            <Button size="sm" className="bg-blue-600">Nova Evolução</Button>
          </CardHeader>
          <CardContent className="space-y-8 relative before:absolute before:left-[21px] before:top-8 before:bottom-8 before:w-0.5 before:bg-slate-100">
            {evolutions.map((evo) => (
              <div key={evo.id} className="relative pl-12">
                <div className="absolute left-0 top-1 w-11 h-11 bg-white border-2 border-blue-500 rounded-full flex items-center justify-center z-10">
                  <Activity size={18} className="text-blue-600" />
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{evo.type}</span>
                      <h4 className="font-bold text-slate-900">{evo.professional}</h4>
                    </div>
                    <span className="text-sm text-slate-500">{evo.date}</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{evo.note}</p>
                  <div className="mt-3 flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 text-xs gap-1"><MessageSquare size={14} /> Comentar</Button>
                    <Button variant="ghost" size="sm" className="h-8 text-xs gap-1"><FileText size={14} /> Ver Laudo</Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-blue-600 text-white">
            <CardHeader>
              <CardTitle className="text-lg">Resumo do Paciente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-blue-100 text-xs uppercase font-bold">Diagnóstico Principal</p>
                <p className="font-medium">TEA - Nível 2 de Suporte</p>
              </div>
              <div>
                <p className="text-blue-100 text-xs uppercase font-bold">Comorbidades</p>
                <div className="flex gap-1 mt-1">
                  <Badge className="bg-white/20 border-none text-white">TOD</Badge>
                  <Badge className="bg-white/20 border-none text-white">TDAH</Badge>
                </div>
              </div>
              <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">Ver Prontuário Completo</Button>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-800">Documentos Recentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {['Laudo_Neurologico.pdf', 'Avaliacao_Fono.pdf', 'Encaminhamento_Escolar.pdf'].map(doc => (
                <div key={doc} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rose-50 rounded-lg text-rose-600"><FileText size={18} /></div>
                    <span className="text-sm font-medium text-slate-700">{doc}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Clinical;