import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Package, AlertCircle, ArrowDown, ArrowUp, Plus, History, ArrowLeft } from 'lucide-react';
import { cn } from "@/lib/utils";
import StockEntryForm from '@/components/inventory/StockEntryForm';

const inventoryItems = [
  { id: '1', name: 'Fraldas G (Pacote)', stock: 15, min: 20, category: 'Higiene' },
  { id: '2', name: 'Papel Sulfite A4', stock: 45, min: 10, category: 'Escritório' },
  { id: '3', name: 'Massinha de Modelar', stock: 8, min: 15, category: 'Terapia' },
  { id: '4', name: 'Álcool em Gel 70%', stock: 32, min: 10, category: 'Higiene' },
];

const movements = [
  { id: '1', item: 'Fraldas G', type: 'SAÍDA', qty: 2, date: '15/05/2024', user: 'Ana Paula' },
  { id: '2', item: 'Papel Sulfite', type: 'ENTRADA', qty: 10, date: '14/05/2024', user: 'Ricardo' },
  { id: '3', item: 'Massinha', type: 'SAÍDA', qty: 5, date: '12/05/2024', user: 'Julia' },
];

const Inventory = () => {
  const [view, setView] = useState<'grid' | 'history' | 'add'>('grid');

  if (view === 'add') {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setView('grid')} className="gap-2">
          <ArrowLeft size={18} /> Voltar para Estoque
        </Button>
        <StockEntryForm onSuccess={() => setView('grid')} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Estoque e Materiais</h2>
          <p className="text-sm text-slate-500">Controle de insumos, materiais terapêuticos e doações físicas.</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setView(view === 'grid' ? 'history' : 'grid')}
          >
            {view === 'grid' ? <History size={18} /> : <Package size={18} />}
            {view === 'grid' ? 'Ver Histórico' : 'Ver Estoque'}
          </Button>
          <Button onClick={() => setView('add')} className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Plus size={18} /> Entrada de Material
          </Button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {inventoryItems.map((item) => {
            const isLow = item.stock < item.min;
            const percentage = Math.min((item.stock / (item.min * 2)) * 100, 100);
            
            return (
              <Card key={item.id} className="border-none shadow-sm">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={cn(
                      "p-2 rounded-lg",
                      isLow ? "bg-rose-50 text-rose-600" : "bg-blue-50 text-blue-600"
                    )}>
                      <Package size={20} />
                    </div>
                    {isLow && (
                      <Badge className="bg-rose-100 text-rose-700 border-none animate-pulse">
                        Estoque Baixo
                      </Badge>
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{item.name}</h4>
                  <p className="text-xs text-slate-500 uppercase font-bold mb-4">{item.category}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Quantidade</span>
                      <span className="font-bold text-slate-900">{item.stock}</span>
                    </div>
                    <Progress value={percentage} className={cn(
                      "h-1.5",
                      isLow ? "bg-rose-100" : "bg-blue-100"
                    )} />
                    <p className="text-[10px] text-slate-400">Mínimo sugerido: {item.min}</p>
                  </div>

                  <div className="flex gap-2 mt-6">
                    <Button variant="outline" size="sm" className="flex-1 h-8"><ArrowDown size={14} /> Saída</Button>
                    <Button variant="outline" size="sm" className="flex-1 h-8"><ArrowUp size={14} /> Entrada</Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Quantidade</TableHead>
                  <TableHead>Responsável</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {movements.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="text-slate-500">{m.date}</TableCell>
                    <TableCell className="font-medium text-slate-900">{m.item}</TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "border-none",
                        m.type === 'ENTRADA' ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                      )}>
                        {m.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold">
                      {m.type === 'ENTRADA' ? '+' : '-'}{m.qty}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{m.user}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Inventory;