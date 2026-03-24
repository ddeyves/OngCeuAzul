import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Phone, Users, Plus } from 'lucide-react';

const units = [
  { id: '1', name: 'Unidade Central', address: 'Rua das Flores, 123 - Centro', phone: '(11) 4002-8922', staff: 12, children: 85 },
  { id: '2', name: 'Unidade Norte', address: 'Av. Brasil, 500 - Jd. América', phone: '(11) 4002-8923', staff: 8, children: 42 },
  { id: '3', name: 'Unidade Sul', address: 'Rua São Paulo, 45 - Vila Nova', phone: '(11) 4002-8924', staff: 6, children: 30 },
];

const Units = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Unidades da ONG</h2>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus size={18} /> Nova Unidade
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units.map((unit) => (
          <Card key={unit.id} className="border-none shadow-sm overflow-hidden group hover:shadow-md transition-all">
            <div className="h-2 bg-blue-600" />
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                  <Building2 size={24} />
                </div>
                <Button variant="ghost" size="sm">Editar</Button>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{unit.name}</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <MapPin size={16} className="shrink-0" />
                  <span>{unit.address}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Phone size={16} className="shrink-0" />
                  <span>{unit.phone}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{unit.staff}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold">Equipe</p>
                </div>
                <div className="text-center border-l border-slate-100">
                  <p className="text-2xl font-bold text-slate-900">{unit.children}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold">Crianças</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Units;