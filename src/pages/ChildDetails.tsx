import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  User, 
  FileText, 
  History, 
  Users2, 
  Calendar, 
  Download,
  Plus,
  Activity,
  X,
  Target
} from 'lucide-react';
import EvolutionForm from '@/components/clinical/EvolutionForm';
import PEISection from '@/components/clinical/PEISection';

const ChildDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isAddingEvolution, setIsAddingEvolution] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/criancas')}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Enzo Gabriel Silva</h2>
            <p className="text-sm text-slate-500">Prontuário #00{id || '1'} • Ativo desde Jan/2023</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><Download size={16} /> Exportar PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="h-32 bg-blue-600 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center text-blue-600 text-2xl font-bold">
                EG
              </div>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="text-center pb-4 border-b border-slate-100">
                <Badge className="bg-blue-50 text-blue-700 border-none mb-2">Nível 2 de Suporte</Badge>
                <p className="text-sm font-medium text-slate-600">7 anos (15/03/2017)</p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Responsável</p>
                  <p className="text-sm font-medium">Carla Oliveira (Mãe)</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Telefone</p>
                  <p className="text-sm font-medium">(11) 98888-7777</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Unidade</p>
                  <p className="text-sm font-medium">Unidade Central</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          {isAddingEvolution ? (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="ghost" size="sm" onClick={() => setIsAddingEvolution(false)} className="gap-2">
                  <X size={16} /> Cancelar
                </Button>
              </div>
              <EvolutionForm onSuccess={() => setIsAddingEvolution(false)} />
            </div>
          ) : (
            <Tabs defaultValue="evolutions" className="space-y-6">
              <TabsList className="bg-white border border-slate-200 p-1 h-12 rounded-xl w-full justify-start overflow-x-auto">
                <TabsTrigger value="evolutions" className="rounded-lg gap-2"><Activity size={16} /> Evoluções</TabsTrigger>
                <TabsTrigger value="pei" className="rounded-lg gap-2"><Target size={16} /> PEI</TabsTrigger>
                <TabsTrigger value="documents" className="rounded-lg gap-2"><FileText size={16} /> Documentos</TabsTrigger>
                <TabsTrigger value="family" className="rounded-lg gap-2"><Users2 size={16} /> Social/Família</TabsTrigger>
              </TabsList>

              <TabsContent value="evolutions" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-slate-800">Histórico de Evoluções</h3>
                  <Button size="sm" className="bg-blue-600 gap-2" onClick={() => setIsAddingEvolution(true)}>
                    <Plus size={16} /> Nova Evolução
                  </Button>
                </div>
                
                {[
                  { date: '14/05/2024', prof: 'Dra. Ana Paula', type: 'Psicologia', note: 'Apresentou melhora no contato visual durante as atividades lúdicas.' },
                  { date: '10/05/2024', prof: 'Dr. Marcos Silva', type: 'Fonoaudiologia', note: 'Trabalhamos fonemas bilabiais. Boa resposta aos estímulos sonoros.' },
                ].map((evo, i) => (
                  <Card key={i} className="border-none shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Badge variant="outline" className="text-[10px] border-blue-200 text-blue-600 mb-1">{evo.type}</Badge>
                          <h4 className="font-bold text-slate-900">{evo.prof}</h4>
                        </div>
                        <span className="text-xs text-slate-500">{evo.date}</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{evo.note}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="pei">
                <PEISection />
              </TabsContent>

              <TabsContent value="documents">
                <Card className="border-none shadow-sm">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {['Laudo_Neurologico_2023.pdf', 'Avaliacao_Escolar.pdf', 'RG_Criança.pdf'].map(doc => (
                        <div key={doc} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-rose-50 rounded-lg text-rose-600"><FileText size={18} /></div>
                            <span className="text-sm font-medium text-slate-700">{doc}</span>
                          </div>
                          <Button variant="ghost" size="sm">Baixar</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChildDetails;