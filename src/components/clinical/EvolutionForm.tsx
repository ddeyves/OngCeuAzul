import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { showError, showSuccess } from "@/utils/toast";
import { Activity, Save, Loader2 } from 'lucide-react';

const evolutionSchema = z.object({
  type: z.string().min(1, "Tipo de terapia é obrigatório"),
  note: z.string().min(10, "A evolução deve ser mais detalhada"),
  date: z.string().min(1, "Data é obrigatória"),
});

const EvolutionForm = ({ childId, onSuccess }: { childId: string, onSuccess: () => void }) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(evolutionSchema),
    defaultValues: { date: new Date().toISOString().split('T')[0] }
  });

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const { error } = await supabase.from('evolutions').insert({
        child_id: childId,
        professional_id: user?.id,
        type: data.type,
        note: data.note,
        date: data.date
      });
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess("Evolução registrada com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['evolutions', childId] });
      onSuccess();
    },
    onError: (error: any) => {
      showError(error.message || "Erro ao salvar evolução");
    }
  });

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Activity className="text-blue-600" size={20} />
          Nova Evolução Clínica
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Especialidade *</Label>
              <select 
                {...register("type")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Selecione...</option>
                <option value="PSICOLOGIA">Psicologia</option>
                <option value="FONO">Fonoaudiologia</option>
                <option value="TO">Terapia Ocupacional</option>
                <option value="SOCIAL">Serviço Social</option>
                <option value="PEDAGOGIA">Psicopedagogia</option>
              </select>
              {errors.type && <p className="text-xs text-rose-500">{errors.type.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Data do Atendimento *</Label>
              <Input {...register("date")} type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Relato da Sessão *</Label>
            <Textarea 
              {...register("note")} 
              placeholder="Descreva o comportamento, atividades realizadas e progresso observado..."
              className="min-h-[150px]"
            />
            {errors.note && <p className="text-xs text-rose-500">{errors.note.message as string}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button 
              type="submit" 
              disabled={mutation.isPending}
              className="bg-blue-600 hover:bg-blue-700 gap-2"
            >
              {mutation.isPending ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
              Salvar Evolução
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default EvolutionForm;