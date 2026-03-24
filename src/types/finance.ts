export type TransactionType = 'RECEITA' | 'DESPESA';
export type ExpenseCategory = 'FIXA' | 'VARIAVEL';

export interface FinancialEntry {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: ExpenseCategory;
  date: string;
  status: 'PAGO' | 'PENDENTE';
}

export interface DRELineItem {
  label: string;
  value: number;
  previousValue: number;
  isTotal?: boolean;
}

export interface MonthlySummary {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}