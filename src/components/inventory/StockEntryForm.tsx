import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { showSuccess } from "@/utils/toast";
import { PackagePlus, Save } from 'lucide-react';

const stockSchema = z.object({
  itemName: z.string().min(3, "Nome do item é obrigatório"),
  quantity: z.string().min(1, "Quantidade é obrigatória"),
  category: z.string().min(1, "Categoria é obrigatória"),
  supplier: z.string().optional(),
  expiryDate: z.string().optional(),
});

const StockEntryForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(stockSchema)
  });

  const onSubmit = (data: any) => {
    console.log("Entrada de Estoque:", data);
    showSuccess("Entrada de material registrada com sucesso!");
    onSuccess();
  };

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <PackagePlus className="text-blue-600" size={20} />
          Registrar Entrada de Material
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Nome do Item *</Label>
            <Input {...register("itemName")} placeholder="Ex: Fraldas G, Papel A4..." />
            {errors.itemName && <p className="text-xs text-rose-500">{errors.itemName.message as string}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Quantidade *</Label>
              <Input {...register("quantity")} type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label>Categoria *</Label>
              <select 
                {...register("category")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Selecione...</option>
                <option value="Higiene">Higiene</option>
                <option value="Escritório">Escritório</option>
                <option value="Terapia">Material Terapêutico</option>
                <option value="Limpeza">Limpeza</option>
                <option value="Alimentação">Alimentação</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Fornecedor/Doador</Label>
              <Input {...register("supplier")} placeholder="Opcional" />
            </div>
            <div className="space-y-2">
              <Label>Data de Validade</Label>
              <Input {...register("expiryDate")} type="date" />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Save size={18} /> Confirmar Entrada
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default StockEntryForm;