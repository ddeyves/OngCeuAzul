import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Target, CheckCircle2, Clock } from 'lucide-react';

const goals = [
  { id: '1', area: 'Comunicação', goal: 'Solicitar itens desejados usando frases de 3 palavras', progress: 65, status: 'Em andamento' },
  { id: '2', area: 'Social', goal: 'Esperar a vez em jogos de tabuleiro por 5 minutos', progress: 30, status: 'Em andamento' },
  { id: '3', area: 'Autonomia', goal: 'Lavar as mãos de forma independente após usar o banheiro', progress: 100, status: 'Concluído' },
];

const PEISection = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800">Plano de Ensino Individualizado (PEI)</h3>
        <Button size="sm" className="bg-blue-600 gap-2">
          <Plus size={16} /> Novo Objetivo
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {goals.map((goal) => (
          <Card key={goal.id} className="border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Target size={20} />
                  </div>
                  <div>
                    <Badge variant="outline" className="text-[10px] border-blue-200 text-blue-600 mb-1">{goal.area}</Badge>
                    <h4 className="font-bold text-slate-900">{goal.goal}</h4>
                  </div>
                </div>
                <Badge className={goal.status === 'Concluído' ? "bg-emerald-50 text-emerald-700 border-none" : "bg-blue-50 text-blue-700 border-none"}>
                  {goal.status}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <span>Progresso da Meta</span>
                  <span>{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2 bg-slate-100" />
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-slate-50">
                <Button variant="ghost" size="sm" className="text-xs gap-1"><Clock size={14} /> Histórico</Button>
                <Button variant="ghost" size="sm" className="text-xs gap-1"><CheckCircle2 size={14} /> Atualizar Progresso</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PEISection;