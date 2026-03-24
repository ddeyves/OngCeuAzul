import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreHorizontal, Filter, Eye } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const childrenData = [
  { id: '1', name: 'Enzo Gabriel Silva', age: 7, support: 'Nível 2', diagnoses: ['TEA', 'TOD'], status: 'Ativo' },
  { id: '2', name: 'Maria Eduarda Santos', age: 5, support: 'Nível 1', diagnoses: ['TEA'], status: 'Ativo' },
  { id: '3', name: 'João Pedro Oliveira', age: 9, support: 'Nível 3', diagnoses: ['TEA', 'TDAH'], status: 'Aguardando' },
  { id: '4', name: 'Ana Clara Lima', age: 6, support: 'Nível 2', diagnoses: ['TEA'], status: 'Ativo' },
];

const Children = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input placeholder="Buscar por nome ou responsável..." className="pl-10 bg-white border-slate-200" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="gap-2">
            <Filter size={18} />
            Filtros
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Plus size={18} />
            Nova Criança
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-semibold text-slate-700">Nome</TableHead>
                <TableHead className="font-semibold text-slate-700">Idade</TableHead>
                <TableHead className="font-semibold text-slate-700">Suporte</TableHead>
                <TableHead className="font-semibold text-slate-700">Diagnósticos</TableHead>
                <TableHead className="font-semibold text-slate-700">Status</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {childrenData.map((child) => (
                <TableRow key={child.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => navigate(`/criancas/${child.id}`)}>
                  <TableCell className="font-medium text-slate-900">{child.name}</TableCell>
                  <TableCell className="text-slate-600">{child.age} anos</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-none">
                      {child.support}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {child.diagnoses.map(d => (
                        <Badge key={d} variant="outline" className="text-[10px] font-bold border-slate-200">
                          {d}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn(
                      "border-none",
                      child.status === 'Ativo' ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                    )}>
                      {child.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600">
                      <Eye size={18} />
                    </Button>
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

export default Children;