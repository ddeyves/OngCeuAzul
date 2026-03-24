import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { showError, showSuccess } from "@/utils/toast";
import { Save, ArrowUpCircle, ArrowDownCircle, Loader2 } from 'lucide-react';

const transactionSchema = z.object({
  description: z.string().min(3, "Descrição é obrigatória"),
  amount: z.string().min(1, "Valor é obrigatório"),
  type: z.enum(["IN", "OUT"]),
  category: z.string().min(1, "Categoria é obrigatória"),
  date: z.string().min(1, "Data é obrigatória"),
  unit_id: z.string().min(1, "Unidade é obrigatória"),
});

const TransactionForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const queryClient = useQueryClient();
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: { type: 'OUT', unit_id: 'central', date: new Date().toISOString().split('T')[0] }
  });

  const type = watch("type");

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const { error } = await supabase.from('transactions').insert({
        ...data,
        amount: Number(data.amount) * (data.type === 'OUT' ? -1 : 1)
      });
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess("Lançamento financeiro realizado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      onSuccess();
    },
    onError: (error: any) => {
      showError(error.message || "Erro ao realizar lançamento");
    }
  });

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Novo Lançamento Financeiro</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
          <div className="flex gap-4 mb-4">
            <Button 
              type="button"
              variant={type === 'IN' ? 'default' : 'outline'}
              className={type === 'IN' ? 'bg-emerald-600 hover:bg-emerald-700 flex-1' : 'flex-1'}
              onClick={() => setValue('type', 'IN')}
            >
              <ArrowUpCircle className="mr-2" size={18} /> Receita
            </Button>
            <Button 
              type="button"
              variant={type === 'OUT' ? 'default' : 'outline'}
              className={type === 'OUT' ? 'bg-rose-600 hover:bg-rose-700 flex-1' : 'flex-1'}
              onClick={() => setValue('type', 'OUT')}
            >
              <ArrowDownCircle className="mr-2" size={18} /> Despesa
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Descrição *</Label>
            <Input {...register("description")} placeholder="Ex: Doação Mensal, Pagamento Luz..." />
            {errors.description && <p className="text-xs text-rose-500">{errors.description.message as string}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Valor (R$) *</Label>
              <Input {...register("amount")} type="number" step="0.01" placeholder="0,00" />
            </div>
            <div className="space-y-2">
              <Label>Data *</Label>
              <Input {...register("date")} type="date" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Categoria *</Label>
              <select 
                {...register("category")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Selecione...</option>
                <option value="publico">Repasse Público</option>
                <option value="doacao">Doação</option>
                <option value="rh">Recursos Humanos</option>
                <option value="infra">Infraestrutura</option>
                <option value="terapia">Materiais Terapêuticos</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Unidade *</Label>
              <select 
                {...register("unit_id")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="central">Unidade Central</option>
                <option value="norte">Unidade Norte</option>
                <option value="sul">Unidade Sul</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button 
              type="submit" 
              disabled={mutation.isPending}
              className="bg-blue-600 hover:bg-blue-700 gap-2"
            >
              {mutation.isPending ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
              Confirmar Lançamento
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default TransactionForm;