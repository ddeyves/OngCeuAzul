import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ShieldCheck, Download, ExternalLink, PieChart } from 'lucide-react';
import { cn } from "@/lib/utils";

const Transparency = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
          <ShieldCheck size={48} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-slate-900">Portal da Transparência</h2>
          <p className="text-slate-500 mt-1">Acompanhe em tempo real a aplicação dos recursos e doações da ONG Céu Azul.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center gap-2">
            <Download size={18} /> Relatório Anual
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="text-blue-600" />
              Origem dos Recursos (2024)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Repasses Públicos</span>
                <span>65%</span>
              </div>
              <Progress value={65} className="h-2 bg-slate-100" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Doações Pessoa Física</span>
                <span>20%</span>
              </div>
              <Progress value={20} className="h-2 bg-slate-100" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Eventos Beneficentes</span>
                <span>15%</span>
              </div>
              <Progress value={15} className="h-2 bg-slate-100" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="text-emerald-600" />
              Prestação de Contas Recente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: 'Convênio Municipal 04/2024', status: 'Aprovado', date: 'Abril 2024' },
              { title: 'Emenda Parlamentar - Equipamentos', status: 'Em análise', date: 'Março 2024' },
              { title: 'Fundo da Infância e Adolescência', status: 'Aprovado', date: 'Fevereiro 2024' },
            ].map((item) => (
              <div key={item.title} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-bold text-slate-800 text-sm">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.date}</p>
                </div>
                <span className={cn(
                  "text-[10px] font-bold px-2 py-1 rounded-full uppercase",
                  item.status === 'Aprovado' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                )}>
                  {item.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Transparency;