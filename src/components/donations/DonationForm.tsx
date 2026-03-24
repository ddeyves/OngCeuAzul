import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { showSuccess } from "@/utils/toast";
import { Gift, DollarSign, Package, Save } from 'lucide-react';

const donationSchema = z.object({
  donorName: z.string().min(3, "Nome do doador é obrigatório"),
  type: z.enum(["FINANCIAL", "MATERIAL"]),
  value: z.string().optional(),
  itemDescription: z.string().optional(),
  quantity: z.string().optional(),
  date: z.string().min(1, "Data é obrigatória"),
  category: z.string().min(1, "Categoria é obrigatória"),
});

const DonationForm = ({ onSuccess, initialType = 'FINANCIAL' }: { onSuccess: () => void, initialType?: 'FINANCIAL' | 'MATERIAL' }) => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: { type: initialType, date: new Date().toISOString().split('T')[0] }
  });

  const type = watch("type");

  const onSubmit = (data: any) => {
    console.log("Nova Doação:", data);
    showSuccess("Doação registrada com sucesso! Obrigado pelo apoio.");
    onSuccess();
  };

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Gift className="text-rose-500" size={20} />
          Registrar Nova Contribuição
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex gap-4 mb-4">
            <Button 
              type="button"
              variant={type === 'FINANCIAL' ? 'default' : 'outline'}
              className={type === 'FINANCIAL' ? 'bg-emerald-600 hover:bg-emerald-700 flex-1' : 'flex-1'}
              onClick={() => setValue('type', 'FINANCIAL')}
            >
              <DollarSign className="mr-2" size={18} /> Financeira
            </Button>
            <Button 
              type="button"
              variant={type === 'MATERIAL' ? 'default' : 'outline'}
              className={type === 'MATERIAL' ? 'bg-blue-600 hover:bg-blue-700 flex-1' : 'flex-1'}
              onClick={() => setValue('type', 'MATERIAL')}
            >
              <Package className="mr-2" size={18} /> Material
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Nome do Doador *</Label>
            <Input {...register("donorName")} placeholder="Nome completo ou Empresa" />
            {errors.donorName && <p className="text-xs text-rose-500">{errors.donorName.message as string}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {type === 'FINANCIAL' ? (
              <div className="space-y-2">
                <Label>Valor (R$) *</Label>
                <Input {...register("value")} type="number" step="0.01" placeholder="0,00" />
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Label>Item *</Label>
                  <Input {...register("itemDescription")} placeholder="Ex: Fraldas, Brinquedos..." />
                </div>
                <div className="space-y-2">
                  <Label>Quantidade *</Label>
                  <Input {...register("quantity")} placeholder="Ex: 10 pacotes, 5 unidades" />
                </div>
              </>
            )}
            <div className="space-y-2">
              <Label>Data *</Label>
              <Input {...register("date")} type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Categoria/Destinação *</Label>
            <select 
              {...register("category")}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Selecione o destino...</option>
              <option value="GERAL">Fundo Geral</option>
              <option value="TERAPIAS">Custeio de Terapias</option>
              <option value="INFRA">Manutenção de Unidade</option>
              <option value="EVENTOS">Eventos Beneficentes</option>
              <option value="ALIMENTACAO">Cestas Básicas / Alimentação</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="submit" className="bg-rose-600 hover:bg-rose-700 gap-2">
              <Save size={18} /> Confirmar Doação
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default DonationForm;