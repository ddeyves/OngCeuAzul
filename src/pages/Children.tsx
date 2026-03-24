import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { useUnit } from '@/context/UnitContext';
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
import { Search, Plus, Filter, Eye, Loader2, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import ChildForm from '@/components/children/ChildForm';

const Children = () => {
  const navigate = useNavigate();
  const { selectedUnit } = useUnit();
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const { data: children, isLoading } = useQuery({
    queryKey: ['children', selectedUnit],
    queryFn: async () => {
      let query = supabase.from('children').select('*');
      if (selectedUnit !== 'all') {
        query = query.eq('unit_id', selectedUnit);
      }
      const { data, error } = await query.order('name');
      if (error) throw error;
      return data;
    }
  });

  const filteredChildren = children?.filter(child => 
    child.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isAdding) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => setIsAdding(false)} className="gap-2">
          <ArrowLeft size={18} /> Voltar para Lista
        </Button>
        <ChildForm onSuccess={() => setIsAdding(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Buscar por nome..." 
            className="pl-10 bg-white border-slate-200" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="gap-2">
            <Filter size={18} />
            Filtros
          </Button>
          <Button onClick={() => setIsAdding(true)} className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Plus size={18} />
            Nova Criança
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-4">
              <Loader2 className="animate-spin text-blue-600" size={32} />
              <p className="text-slate-500 font-medium">Carregando pacientes...</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-semibold text-slate-700">Nome</TableHead>
                  <TableHead className="font-semibold text-slate-700">Suporte</TableHead>
                  <TableHead className="font-semibold text-slate-700">Status</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredChildren?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-32 text-center text-slate-500">
                      Nenhuma criança encontrada.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredChildren?.map((child) => (
                    <TableRow 
                      key={child.id} 
                      className="hover:bg-slate-50/50 transition-colors cursor-pointer" 
                      onClick={() => navigate(`/criancas/${child.id}`)}
                    >
                      <TableCell className="font-medium text-slate-900">{child.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-none">
                          Nível {child.support_level}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "border-none",
                          child.status === 'ATIVO' ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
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
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Children;