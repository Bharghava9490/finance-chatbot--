import React from 'react';
import { Target, TrendingUp } from 'lucide-react';
import { FinancialData, UserPersona } from '../../types';

interface FinancialGoalsProps {
  financialData: FinancialData;
  userPersona: UserPersona;
}

const FinancialGoals: React.FC<FinancialGoalsProps> = ({ financialData, userPersona }) => {
  const emergencyFundProgress = (financialData.emergencyFund / (financialData.monthlyExpenses * 6)) * 100;
  const savingsGoalProgress = (financialData.savings / financialData.savingsGoal) * 100;

  const goals = [
    {
      title: userPersona === 'student' ? 'Emergency Buffer' : 'Emergency Fund',
      current: financialData.emergencyFund,
      target: financialData.monthlyExpenses * (userPersona === 'student' ? 3 : 6),
      progress: Math.min(emergencyFundProgress, 100),
      description: userPersona === 'student' 
        ? '3 months of expenses recommended for students'
        : '6 months of expenses for financial security'
    },
    {
      title: 'Savings Goal',
      current: financialData.savings,
      target: financialData.savingsGoal,
      progress: Math.min(savingsGoalProgress, 100),
      description: userPersona === 'student'
        ? 'Building your financial foundation'
        : 'Working toward your financial objectives'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Target className="h-5 w-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-900">Financial Goals</h2>
      </div>
      
      <div className="space-y-6">
        {goals.map((goal, index) => (
          <div key={index} className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-900">{goal.title}</h3>
              <span className="text-sm text-gray-600">
                {goal.progress.toFixed(0)}%
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-teal-500 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
            
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">
                ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
              </span>
              <span className="text-gray-500">
                ${(goal.target - goal.current).toLocaleString()} to go
              </span>
            </div>
            
            <p className="text-xs text-gray-500">{goal.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">Goal Recommendation</h3>
            <p className="text-blue-800 text-sm leading-relaxed">
              {userPersona === 'student'
                ? "Focus on building your emergency buffer first, then start a small investment account once you have $1,000 saved."
                : "With your current savings rate, you're on track to meet your emergency fund goal in 8 months. Consider automating transfers to stay consistent."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialGoals;