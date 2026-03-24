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
import { Save, Loader2, UserPlus } from 'lucide-react';

const childSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  birth_date: z.string().min(1, "Data de nascimento é obrigatória"),
  support_level: z.enum(["1", "2", "3"]),
  unit_id: z.string().min(1, "Unidade é obrigatória"),
  status: z.enum(["ATIVO", "AGUARDANDO", "DESLIGADO"]),
});

const ChildForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const queryClient = useQueryClient();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(childSchema),
    defaultValues: { status: 'ATIVO', support_level: '1', unit_id: 'central' }
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const { error } = await supabase.from('children').insert(data);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess("Criança cadastrada com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['children'] });
      onSuccess();
    },
    onError: (error: any) => {
      showError(error.message || "Erro ao cadastrar criança");
    }
  });

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <UserPlus className="text-blue-600" size={20} />
          Cadastrar Novo Paciente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
          <div className="space-y-2">
            <Label>Nome Completo *</Label>
            <Input {...register("name")} placeholder="Nome da criança" />
            {errors.name && <p className="text-xs text-rose-500">{errors.name.message as string}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Data de Nascimento *</Label>
              <Input {...register("birth_date")} type="date" />
              {errors.birth_date && <p className="text-xs text-rose-500">{errors.birth_date.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Nível de Suporte *</Label>
              <select 
                {...register("support_level")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="1">Nível 1 (Leve)</option>
                <option value="2">Nível 2 (Moderado)</option>
                <option value="3">Nível 3 (Severo)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <div className="space-y-2">
              <Label>Status Inicial *</Label>
              <select 
                {...register("status")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="ATIVO">Ativo</option>
                <option value="AGUARDANDO">Aguardando Vaga</option>
                <option value="DESLIGADO">Desligado</option>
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
              Salvar Cadastro
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ChildForm;