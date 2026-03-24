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
import { Save, Users } from 'lucide-react';

const familySchema = z.object({
  responsibleName: z.string().min(3, "Nome do responsável é obrigatório"),
  cpf: z.string().min(11, "CPF inválido"),
  phone: z.string().min(10, "Telefone obrigatório"),
  income: z.string().min(1, "Renda familiar é obrigatória"),
  housingStatus: z.string().min(1, "Situação de moradia é obrigatória"),
  benefits: z.string().optional(),
  address: z.string().min(5, "Endereço completo é obrigatório"),
});

const FamilyForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(familySchema)
  });

  const onSubmit = (data: any) => {
    console.log("Nova Família:", data);
    showSuccess("Família cadastrada com sucesso!");
    onSuccess();
  };

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Users className="text-blue-600" size={20} />
          Cadastro Socioeconômico
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nome do Responsável *</Label>
              <Input {...register("responsibleName")} placeholder="Nome completo" />
              {errors.responsibleName && <p className="text-xs text-rose-500">{errors.responsibleName.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>CPF *</Label>
              <Input {...register("cpf")} placeholder="000.000.000-00" />
              {errors.cpf && <p className="text-xs text-rose-500">{errors.cpf.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Telefone *</Label>
              <Input {...register("phone")} placeholder="(00) 00000-0000" />
              {errors.phone && <p className="text-xs text-rose-500">{errors.phone.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Renda Familiar Mensal *</Label>
              <Input {...register("income")} type="number" placeholder="R$ 0,00" />
              {errors.income && <p className="text-xs text-rose-500">{errors.income.message as string}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Endereço Completo *</Label>
            <Input {...register("address")} placeholder="Rua, número, bairro, cidade" />
            {errors.address && <p className="text-xs text-rose-500">{errors.address.message as string}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Situação de Moradia *</Label>
              <select 
                {...register("housingStatus")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Selecione...</option>
                <option value="PROPRIA">Própria</option>
                <option value="ALUGADA">Alugada</option>
                <option value="CEDIDA">Cedida</option>
              </select>
              {errors.housingStatus && <p className="text-xs text-rose-500">{errors.housingStatus.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Benefícios Sociais (BPC, Bolsa Família, etc)</Label>
              <Input {...register("benefits")} placeholder="Liste os benefícios" />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Save size={18} /> Salvar Cadastro
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default FamilyForm;