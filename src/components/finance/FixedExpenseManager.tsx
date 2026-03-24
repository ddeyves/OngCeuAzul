import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { showSuccess } from "@/utils/toast";
import { Plus, Trash2 } from 'lucide-react';

const schema = z.object({
  description: z.string().min(3, "Descrição deve ter pelo menos 3 caracteres"),
  amount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Valor deve ser maior que zero"),
  dueDate: z.string().min(1, "Data de vencimento é obrigatória"),
  category: z.string().min(1, "Categoria é obrigatória"),
});

const FixedExpenseManager = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: any) => {
    console.log("Nova despesa fixa:", data);
    showSuccess("Despesa fixa prevista lançada com sucesso!");
    reset();
  };

  const mockFixed = [
    { id: '1', desc: 'Aluguel Unidade Centro', value: 3500, due: 'Dia 05', cat: 'Infraestrutura' },
    { id: '2', desc: 'Internet Fibra', value: 250, due: 'Dia 10', cat: 'Utilidades' },
    { id: '3', desc: 'Energia Elétrica', value: 850, due: 'Dia 15', cat: 'Utilidades' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-1 border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Lançar Despesa Fixa</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Descrição *</Label>
              <Input {...register("description")} placeholder="Ex: Aluguel, Salários..." />
              {errors.description && <p className="text-xs text-rose-500">{errors.description.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Valor (R$) *</Label>
              <Input {...register("amount")} type="number" step="0.01" placeholder="0,00" />
              {errors.amount && <p className="text-xs text-rose-500">{errors.amount.message as string}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vencimento *</Label>
                <Input {...register("dueDate")} type="date" />
              </div>
              <div className="space-y-2">
                <Label>Categoria *</Label>
                <Input {...register("category")} placeholder="Ex: RH, Aluguel" />
              </div>
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              <Plus size={18} className="mr-2" /> Agendar Despesa
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2 border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Despesas Fixas Recorrentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockFixed.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-bold text-slate-900">{item.desc}</p>
                  <p className="text-xs text-slate-500">{item.cat} • Vence {item.due}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-slate-900">R$ {item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  <Button variant="ghost" size="icon" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50">
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FixedExpenseManager;