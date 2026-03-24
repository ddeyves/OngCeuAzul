import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { showSuccess } from "@/utils/toast";
import { HandHelping, Save, Mail, Phone } from 'lucide-react';

const volunteerSchema = z.object({
  name: z.string().min(3, "Nome é obrigatório"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone é obrigatório"),
  role: z.string().min(1, "Área de atuação é obrigatória"),
  availability: z.string().min(1, "Disponibilidade é obrigatória"),
  skills: z.string().optional(),
});

const VolunteerForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(volunteerSchema)
  });

  const onSubmit = (data: any) => {
    console.log("Novo Voluntário:", data);
    showSuccess("Voluntário cadastrado com sucesso! Bem-vindo à equipe.");
    onSuccess();
  };

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <HandHelping className="text-blue-600" size={20} />
          Cadastro de Novo Voluntário
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Nome Completo *</Label>
            <Input {...register("name")} placeholder="Nome do voluntário" />
            {errors.name && <p className="text-xs text-rose-500">{errors.name.message as string}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>E-mail *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <Input {...register("email")} className="pl-10" placeholder="email@exemplo.com" />
              </div>
              {errors.email && <p className="text-xs text-rose-500">{errors.email.message as string}</p>}
            </div>
            <div className="space-y-2">
              <Label>Telefone *</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <Input {...register("phone")} className="pl-10" placeholder="(00) 00000-0000" />
              </div>
              {errors.phone && <p className="text-xs text-rose-500">{errors.phone.message as string}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Área de Atuação *</Label>
              <select 
                {...register("role")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Selecione...</option>
                <option value="EVENTOS">Eventos e Captação</option>
                <option value="CLINICO">Apoio Clínico</option>
                <option value="ADMIN">Administrativo</option>
                <option value="SOCIAL">Apoio Social / Visitas</option>
                <option value="COMUNICACAO">Comunicação e Marketing</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Disponibilidade *</Label>
              <Input {...register("availability")} placeholder="Ex: Sábados de manhã, 4h/semana" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Habilidades / Observações</Label>
            <Input {...register("skills")} placeholder="Ex: Psicólogo, Designer, Experiência com crianças..." />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Save size={18} /> Salvar Voluntário
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default VolunteerForm;