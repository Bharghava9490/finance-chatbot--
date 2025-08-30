export type UserPersona = 'student' | 'professional';

export type MessageCategory = 'general' | 'savings' | 'taxes' | 'investments' | 'budgeting';

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  category: MessageCategory;
}

export interface FinancialData {
  monthlyIncome: number;
  monthlyExpenses: number;
  savings: number;
  investments: number;
  debt: number;
  expenseBreakdown: {
    housing: number;
    food: number;
    transportation: number;
    entertainment: number;
    utilities: number;
    other: number;
  };
  savingsGoal: number;
  emergencyFund: number;
}

export interface ChatResponse {
  content: string;
  suggestions?: string[];
}