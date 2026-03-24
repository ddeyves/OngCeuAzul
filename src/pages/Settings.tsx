import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, Bell, Database } from 'lucide-react';

const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-white border border-slate-200 p-1 h-12 rounded-xl">
          <TabsTrigger value="profile" className="rounded-lg gap-2"><User size={16} /> Perfil</TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg gap-2"><Shield size={16} /> Segurança</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg gap-2"><Bell size={16} /> Notificações</TabsTrigger>
          <TabsTrigger value="system" className="rounded-lg gap-2"><Database size={16} /> Sistema</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 rounded-full bg-slate-200 border-4 border-white shadow-sm" />
                <Button variant="outline">Alterar Foto</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nome Completo</Label>
                  <Input defaultValue="Dr. Ricardo Silva" />
                </div>
                <div className="space-y-2">
                  <Label>E-mail</Label>
                  <Input defaultValue="ricardo.silva@ceuazul.org" />
                </div>
                <div className="space-y-2">
                  <Label>Cargo</Label>
                  <Input defaultValue="Gestor de Unidade" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Telefone</Label>
                  <Input defaultValue="(11) 98888-7777" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="bg-blue-600">Salvar Alterações</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Segurança da Conta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Senha Atual</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Nova Senha</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Confirmar Nova Senha</Label>
                  <Input type="password" />
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Autenticação em Duas Etapas</h4>
                <p className="text-sm text-slate-500 mb-4">Adicione uma camada extra de segurança à sua conta.</p>
                <Button variant="outline">Configurar 2FA</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;