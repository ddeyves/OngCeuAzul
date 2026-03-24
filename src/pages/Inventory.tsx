import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Package, AlertCircle, ArrowDown, ArrowUp, Plus } from 'lucide-react';
import { cn } from "@/lib/utils";

const inventoryItems = [
  { id: '1', name: 'Fraldas G (Pacote)', stock: 15, min: 20, category: 'Higiene' },
  { id: '2', name: 'Papel Sulfite A4', stock: 45, min: 10, category: 'Escritório' },
  { id: '3', name: 'Massinha de Modelar', stock: 8, min: 15, category: 'Terapia' },
  { id: '4', name: 'Álcool em Gel 70%', stock: 32, min: 10, category: 'Higiene' },
];

const Inventory = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Estoque e Materiais</h2>
          <p className="text-sm text-slate-500">Controle de insumos, materiais terapêuticos e doações físicas.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={18} /> Entrada de Material
        </Button>
      </div>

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
    </div>
  );
};

export default Inventory;