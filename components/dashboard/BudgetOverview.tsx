import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';
import { FinancialData, UserPersona } from '../../types';

interface BudgetOverviewProps {
  financialData: FinancialData;
  userPersona: UserPersona;
}

const BudgetOverview: React.FC<BudgetOverviewProps> = ({ financialData, userPersona }) => {
  const savings = financialData.monthlyIncome - financialData.monthlyExpenses;
  const savingsRate = (savings / financialData.monthlyIncome) * 100;
  
  const cards = [
    {
      title: userPersona === 'student' ? 'Monthly Money In' : 'Monthly Income',
      value: `$${financialData.monthlyIncome.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Monthly Expenses',
      value: `$${financialData.monthlyExpenses.toLocaleString()}`,
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Net Savings',
      value: `$${savings.toLocaleString()}`,
      icon: DollarSign,
      color: savings >= 0 ? 'text-blue-600' : 'text-red-600',
      bgColor: savings >= 0 ? 'bg-blue-50' : 'bg-red-50'
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      icon: Target,
      color: savingsRate >= 20 ? 'text-green-600' : savingsRate >= 10 ? 'text-yellow-600' : 'text-red-600',
      bgColor: savingsRate >= 20 ? 'bg-green-50' : savingsRate >= 10 ? 'bg-yellow-50' : 'bg-red-50'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Budget Overview</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className={`rounded-lg p-2 ${card.bgColor}`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">{card.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">
          {userPersona === 'student' ? 'Money Tip' : 'Financial Insight'}
        </h3>
        <p className="text-blue-800 text-sm leading-relaxed">
          {userPersona === 'student'
            ? savingsRate >= 10 
              ? "Great job! You're saving a good percentage of your income. Consider opening a high-yield savings account."
              : "Try to save at least 10% of your income. Start small - even $25/month builds the savings habit!"
            : savingsRate >= 20
              ? "Excellent savings rate! Consider increasing your investment allocation for long-term growth."
              : "Consider optimizing your expense categories to reach a 20% savings rate for optimal wealth building."
          }
        </p>
      </div>
    </div>
  );
};

export default BudgetOverview;