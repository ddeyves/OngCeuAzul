import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Wallet, 
  Download,
  FileSpreadsheet
} from 'lucide-react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

const transactions = [
  { id: '1', desc: 'Repasse Municipal - Convênio 04/2024', value: 15000, type: 'IN', date: '10/05/2024', cat: 'Público' },
  { id: '2', desc: 'Aluguel Unidade Centro', value: -3500, type: 'OUT', date: '05/05/2024', cat: 'Infra' },
  { id: '3', desc: 'Doação Pessoa Física - Campanha Azul', value: 1200, type: 'IN', date: '02/05/2024', cat: 'Doação' },
  { id: '4', desc: 'Salários Equipe Terapêutica', value: -12800, type: 'OUT', date: '01/05/2024', cat: 'RH' },
];

const Finance = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-600 text-white border-none shadow-lg">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <ArrowUpCircle size={24} />
            </div>
            <div>
              <p className="text-emerald-100 text-sm">Total Receitas</p>
              <h3 className="text-2xl font-bold">R$ 16.200,00</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-rose-600 text-white border-none shadow-lg">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <ArrowDownCircle size={24} />
            </div>
            <div>
              <p className="text-rose-100 text-sm">Total Despesas</p>
              <h3 className="text-2xl font-bold">R$ 16.300,00</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-blue-600 text-white border-none shadow-lg">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-blue-100 text-sm">Saldo em Caixa</p>
              <h3 className="text-2xl font-bold">R$ 84.500,00</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-800">Últimas Movimentações</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download size={16} />
            PDF
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <FileSpreadsheet size={16} />
            Excel
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="text-slate-500">{t.date}</TableCell>
                  <TableCell className="font-medium text-slate-900">{t.desc}</TableCell>
                  <TableCell>
                    <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded-full text-slate-600">
                      {t.cat}
                    </span>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-bold",
                    t.type === 'IN' ? "text-emerald-600" : "text-rose-600"
                  )}>
                    {t.type === 'IN' ? '+' : '-'} R$ {Math.abs(t.value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Finance;

import { cn } from "@/lib/utils";