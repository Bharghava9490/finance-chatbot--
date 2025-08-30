import { FinancialData } from '../types';

export const mockFinancialData: FinancialData = {
  monthlyIncome: 4500,
  monthlyExpenses: 3200,
  savings: 12000,
  investments: 25000,
  debt: 8500,
  expenseBreakdown: {
    housing: 1400,
    food: 600,
    transportation: 350,
    entertainment: 300,
    utilities: 200,
    other: 350
  },
  savingsGoal: 20000,
  emergencyFund: 8000
};