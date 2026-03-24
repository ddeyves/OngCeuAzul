import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Mail, Lock, User, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { showError, showSuccess } from '@/utils/toast';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const isPlaceholder = import.meta.env.VITE_SUPABASE_URL?.includes("placeholder");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isPlaceholder) {
      return showError("Por favor, clique no botão 'Add Supabase' acima para configurar o banco de dados primeiro.");
    }

    if (formData.password !== formData.confirmPassword) {
      return showError("As senhas não coincidem");
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
            role: 'ADMIN'
          }
        }
      });

      if (error) throw error;

      setSuccess(true);
      showSuccess("Conta criada com sucesso!");
    } catch (error: any) {
      console.error("Erro no registro:", error);
      showError(error.message || "Erro ao criar conta. Verifique se a integração com Supabase está ativa.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <Card className="w-full max-w-md border-none shadow-xl text-center p-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
              <CheckCircle size={48} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Verifique seu E-mail</h2>
          <p className="text-slate-600 mb-6">
            Enviamos um link de confirmação para <strong>{formData.email}</strong>. 
            Você precisa clicar no link para ativar sua conta de administrador.
          </p>
          <Button onClick={() => navigate('/login')} className="w-full bg-blue-600">
            Ir para o Login
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl text-white shadow-lg mb-4">
            <Shield size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Céu Azul</h1>
          <p className="text-slate-500">Crie sua conta de administrador</p>
        </div>

        {isPlaceholder && (
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3 text-amber-800 text-sm">
            <AlertCircle className="shrink-0" size={20} />
            <p><strong>Atenção:</strong> Você precisa clicar no botão <strong>"Add Supabase"</strong> acima para que o registro funcione.</p>
          </div>
        )}

        <Card className="border-none shadow-xl bg-white">
          <CardHeader>
            <CardTitle className="text-2xl">Registrar-se</CardTitle>
            <CardDescription>Preencha os dados para começar</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label>Nome Completo</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input 
                    className="pl-10"
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input 
                    type="email"
                    className="pl-10"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input 
                    type="password"
                    className="pl-10"
                    required
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Confirmar Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input 
                    type="password"
                    className="pl-10"
                    required
                    value={formData.confirmPassword}
                    onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                  />
                </div>
              </div>
              <Button disabled={loading || isPlaceholder} className="w-full h-12 bg-blue-600 hover:bg-blue-700 font-bold gap-2">
                {loading ? <Loader2 className="animate-spin" /> : "Criar Conta Administradora"}
              </Button>
            </form>
            <div className="mt-6 text-center">
              <Link to="/login" className="text-sm text-blue-600 hover:underline">Já tem uma conta? Faça login</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;