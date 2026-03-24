import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

const MonthlyCashFlow = () => {
  const data = [
    { month: 'Jan', entradas: 42000, saidas: 38000, saldo: 4000 },
    { month: 'Fev', entradas: 45000, saidas: 41000, saldo: 4000 },
    { month: 'Mar', entradas: 48000, saidas: 42000, saldo: 6000 },
    { month: 'Abr', entradas: 50000, saidas: 45000, saldo: 5000 },
    { month: 'Mai', entradas: 52000, saidas: 44000, saldo: 8000 },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm">
        <CardContent className="p-6 h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" align="right" height={36}/>
              <Bar name="Entradas" dataKey="entradas" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar name="Saídas" dataKey="saidas" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Mês</TableHead>
                <TableHead className="text-right">Entradas (R$)</TableHead>
                <TableHead className="text-right">Saídas (R$)</TableHead>
                <TableHead className="text-right">Saldo Mensal</TableHead>
                <TableHead className="text-right">Acumulado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item, idx) => {
                const acumulado = data.slice(0, idx + 1).reduce((acc, curr) => acc + curr.saldo, 0);
                return (
                  <TableRow key={item.month}>
                    <TableCell className="font-bold text-slate-700">{item.month}</TableCell>
                    <TableCell className="text-right text-emerald-600 font-medium">
                      {item.entradas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-right text-rose-600 font-medium">
                      {item.saidas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className={cn(
                      "text-right font-bold",
                      item.saldo >= 0 ? "text-emerald-700" : "text-rose-700"
                    )}>
                      {item.saldo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-right font-bold text-blue-600">
                      {acumulado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default MonthlyCashFlow;