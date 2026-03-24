import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar, Filter, PieChart, BarChart3 } from 'lucide-react';

const reportTypes = [
  { title: 'Relatório de Atendimentos', desc: 'Consolidado mensal de sessões por profissional e especialidade.', icon: BarChart3, color: 'bg-blue-500' },
  { title: 'Demonstrativo Financeiro', desc: 'Fluxo de caixa detalhado com categorias de receitas e despesas.', icon: PieChart, color: 'bg-emerald-500' },
  { title: 'Perfil Socioeconômico', desc: 'Dados demográficos e sociais das famílias atendidas.', icon: FileText, color: 'bg-indigo-500' },
  { title: 'Relatório de Transparência', desc: 'Documento pronto para prestação de contas pública.', icon: Download, color: 'bg-slate-700' },
];

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Relatórios e BI</h2>
          <p className="text-sm text-slate-500">Gere documentos e analise dados consolidados da instituição.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar size={18} />
            Últimos 30 dias
          </Button>
          <Button variant="outline" className="gap-2">
            <Filter size={18} />
            Filtros Avançados
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report) => (
          <Card key={report.title} className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-6 flex items-start gap-6">
              <div className={cn("p-4 rounded-2xl text-white shrink-0", report.color)}>
                <report.icon size={28} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">{report.title}</h4>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{report.desc}</p>
                <div className="flex gap-3 mt-4">
                  <Button size="sm" variant="secondary" className="gap-2">Visualizar</Button>
                  <Button size="sm" variant="outline" className="gap-2"><Download size={14} /> PDF</Button>
                  <Button size="sm" variant="outline" className="gap-2"><Download size={14} /> Excel</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

import { cn } from "@/lib/utils";
export default Reports;