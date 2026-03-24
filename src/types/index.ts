export type UserRole = 'PRESIDENTE' | 'GESTOR' | 'PROFISSIONAL' | 'FINANCEIRO' | 'ADMIN';

export interface Unit {
  id: string;
  name: string;
  cnpj: string;
  address: string;
  responsible: string;
}

export interface Child {
  id: string;
  name: string;
  birthDate: string;
  guardianName: string;
  phone: string;
  unitId: string;
  supportLevel: '1' | '2' | '3';
  diagnoses: string[];
  status: 'ATIVO' | 'AGUARDANDO' | 'DESLIGADO';
}

export interface Appointment {
  id: string;
  childId: string;
  professionalId: string;
  date: string;
  type: 'PSICOLOGIA' | 'FONO' | 'TO' | 'SOCIAL';
  status: 'REALIZADO' | 'FALTA' | 'AGENDADO';
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'RECEITA' | 'DESPESA';
  category: string;
  date: string;
  unitId: string;
}