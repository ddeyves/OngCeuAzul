import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const DREReport = () => {
  const totalRevenue = 50000;
  const prevTotalRevenue = 45000;

  const dreData = [
    { label: 'RECEITA BRUTA', value: 50000, prev: 45000, isTotal: true },
    { label: '(-) Impostos e Deduções', value: -2500, prev: -2200 },
    { label: 'RECEITA LÍQUIDA', value: 47500, prev: 42800, isTotal: true },
    { label: '(-) Custos Variáveis (Terapias)', value: -15000, prev: -12000 },
    { label: 'MARGEM DE CONTRIBUIÇÃO', value: 32500, prev: 30800, isTotal: true },
    { label: '(-) Despesas Fixas (RH)', value: -18000, prev: -17500 },
    { label: '(-) Despesas Administrativas', value: -4500, prev: -4200 },
    { label: '(-) Marketing e Captação', value: -1200, prev: -1000 },
    { label: 'RESULTADO OPERACIONAL (EBITDA)', value: 8800, prev: 8100, isTotal: true },
    { label: '(-) Depreciação/Amortização', value: -800, prev: -800 },
    { label: 'RESULTADO LÍQUIDO DO PERÍODO', value: 8000, prev: 7300, isTotal: true },
  ];

  const calculateAV = (val: number) => ((Math.abs(val) / totalRevenue) * 100).toFixed(1);
  const calculateAH = (val: number, prev: number) => {
    if (prev === 0) return "0.0";
    return (((val - prev) / Math.abs(prev)) * 100).toFixed(1);
  };

  return (
    <Card className="border-none shadow-sm overflow-hidden">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100">
        <CardTitle className="text-lg flex items-center justify-between">
          <span>Demonstrativo de Resultado (DRE)</span>
          <span className="text-sm font-normal text-slate-500">Maio 2024 vs Abril 2024</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[40%]">Descrição</TableHead>
              <TableHead className="text-right">Valor (R$)</TableHead>
              <TableHead className="text-right">AV (%)</TableHead>
              <TableHead className="text-right">AH (%)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dreData.map((item, idx) => {
              const ah = Number(calculateAH(item.value, item.prev));
              return (
                <TableRow key={idx} className={cn(
                  item.isTotal ? "bg-slate-50/80 font-bold" : "hover:bg-slate-50/30"
                )}>
                  <TableCell className={cn(item.isTotal ? "text-slate-900" : "text-slate-600 pl-8")}>
                    {item.label}
                  </TableCell>
                  <TableCell className={cn(
                    "text-right",
                    item.value < 0 ? "text-rose-600" : "text-slate-900"
                  )}>
                    {item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">
                    {calculateAV(item.value)}%
                  </TableCell>
                  <TableCell className="text-right">
                    <div className={cn(
                      "flex items-center justify-end gap-1 font-bold",
                      ah > 0 ? "text-emerald-600" : ah < 0 ? "text-rose-600" : "text-slate-400"
                    )}>
                      {ah > 0 ? <ArrowUpRight size={14} /> : ah < 0 ? <ArrowDownRight size={14} /> : null}
                      {Math.abs(ah)}%
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default DREReport;