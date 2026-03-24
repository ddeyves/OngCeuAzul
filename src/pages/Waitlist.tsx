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
import { Clock, AlertTriangle, UserPlus, Search, Filter } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const waitlistData = [
  { id: '1', name: 'Gabriel Souza', age: 4, level: 'Nível 3', time: '8 meses', priority: 'Alta', status: 'Aguardando Vaga' },
  { id: '2', name: 'Beatriz Lima', age: 6, level: 'Nível 2', time: '5 meses', priority: 'Média', status: 'Em Triagem' },
  { id: '3', name: 'Lucas Ferreira', age: 3, level: 'Nível 3', time: '11 meses', priority: 'Crítica', status: 'Aguardando Vaga' },
  { id: '4', name: 'Sophia Rocha', age: 5, level: 'Nível 1', time: '2 meses', priority: 'Baixa', status: 'Documentação' },
];

const Waitlist = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">Fila de Espera</h2>
          <p className="text-sm text-slate-500">Gerencie a prioridade e o tempo de espera para novos atendimentos.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <UserPlus size={18} /> Nova Inscrição
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-rose-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-rose-600 rounded-xl text-white">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-rose-600 text-xs font-bold uppercase">Prioridade Crítica</p>
              <h3 className="text-2xl font-bold text-slate-900">12</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-blue-50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-600 rounded-xl text-white">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-blue-600 text-xs font-bold uppercase">Tempo Médio</p>
              <h3 className="text-2xl font-bold text-slate-900">6.4 meses</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-slate-100">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-slate-600 rounded-xl text-white">
              <Search size={24} />
            </div>
            <div>
              <p className="text-slate-600 text-xs font-bold uppercase">Total na Fila</p>
              <h3 className="text-2xl font-bold text-slate-900">48</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Criança</TableHead>
                <TableHead>Suporte</TableHead>
                <TableHead>Tempo de Espera</TableHead>
                <TableHead>Prioridade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {waitlistData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div>
                      <p className="font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.age} anos</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-slate-200">{item.level}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{item.time}</TableCell>
                  <TableCell>
                    <Badge className={cn(
                      "border-none",
                      item.priority === 'Crítica' ? "bg-rose-100 text-rose-700" :
                      item.priority === 'Alta' ? "bg-orange-100 text-orange-700" :
                      item.priority === 'Média' ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700"
                    )}>
                      {item.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-medium text-slate-500">{item.status}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-blue-600">Chamar</Button>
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

export default Waitlist;