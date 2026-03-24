import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { UserPlus, Shield, Mail, Building } from 'lucide-react';

const users = [
  { id: '1', name: 'Ricardo Silva', email: 'ricardo@ceuazul.org', role: 'GESTOR', unit: 'Unidade Central', status: 'Ativo' },
  { id: '2', name: 'Ana Paula', email: 'ana.paula@ceuazul.org', role: 'PROFISSIONAL', unit: 'Unidade Central', status: 'Ativo' },
  { id: '3', name: 'Marcos Lima', email: 'marcos@ceuazul.org', role: 'FINANCEIRO', unit: 'Todas', status: 'Ativo' },
  { id: '4', name: 'Julia Costa', email: 'julia@ceuazul.org', role: 'PROFISSIONAL', unit: 'Unidade Norte', status: 'Inativo' },
];

const Users = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Equipe e Permissões</h2>
          <p className="text-sm text-slate-500">Gerencie os acessos e perfis dos colaboradores da ONG.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <UserPlus size={18} /> Convidar Membro
        </Button>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Colaborador</TableHead>
                <TableHead>Perfil</TableHead>
                <TableHead>Unidade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1 border-slate-200 text-slate-600">
                      <Shield size={12} /> {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Building size={14} /> {user.unit}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={user.status === 'Ativo' ? "bg-emerald-50 text-emerald-700 border-none" : "bg-slate-100 text-slate-500 border-none"}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Editar</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Users;