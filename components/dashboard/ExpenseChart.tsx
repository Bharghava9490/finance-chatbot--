import React from 'react';
import { FinancialData, UserPersona } from '../../types';

interface ExpenseChartProps {
  financialData: FinancialData;
  userPersona: UserPersona;
}

const ExpenseChart: React.FC<ExpenseChartProps> = ({ financialData, userPersona }) => {
  const { expenseBreakdown } = financialData;
  const total = Object.values(expenseBreakdown).reduce((sum, value) => sum + value, 0);
  
  const expenses = [
    { name: 'Housing', amount: expenseBreakdown.housing, color: 'bg-blue-500' },
    { name: 'Food', amount: expenseBreakdown.food, color: 'bg-green-500' },
    { name: 'Transportation', amount: expenseBreakdown.transportation, color: 'bg-yellow-500' },
    { name: 'Entertainment', amount: expenseBreakdown.entertainment, color: 'bg-purple-500' },
    { name: 'Utilities', amount: expenseBreakdown.utilities, color: 'bg-red-500' },
    { name: 'Other', amount: expenseBreakdown.other, color: 'bg-gray-500' }
  ].sort((a, b) => b.amount - a.amount);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Expense Breakdown</h2>
      
      <div className="space-y-4">
        {expenses.map((expense, index) => {
          const percentage = (expense.amount / total) * 100;
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{expense.name}</span>
                <div className="text-right">
                  <span className="text-sm font-semibold text-gray-900">
                    ${expense.amount.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-1000 ${expense.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">Spending Analysis</h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          {userPersona === 'student'
            ? `Your biggest expense is ${expenses[0].name.toLowerCase()} at ${((expenses[0].amount / total) * 100).toFixed(1)}%. This is typical for students. Consider ways to optimize your ${expenses[1].name.toLowerCase()} spending.`
            : `Housing represents ${((expenses[0].amount / total) * 100).toFixed(1)}% of your expenses. The recommended housing ratio is 25-30% of income. Consider reviewing your ${expenses[1].name.toLowerCase()} budget for optimization opportunities.`
          }
        </p>
      </div>
    </div>
  );
};

export default ExpenseChart;