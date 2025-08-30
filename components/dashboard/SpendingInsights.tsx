import React from 'react';
import { AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react';
import { FinancialData, UserPersona } from '../../types';

interface SpendingInsightsProps {
  financialData: FinancialData;
  userPersona: UserPersona;
}

const SpendingInsights: React.FC<SpendingInsightsProps> = ({ financialData, userPersona }) => {
  const savings = financialData.monthlyIncome - financialData.monthlyExpenses;
  const savingsRate = (savings / financialData.monthlyIncome) * 100;
  const housingRatio = (financialData.expenseBreakdown.housing / financialData.monthlyIncome) * 100;

  const insights = [];

  // Housing ratio insight
  if (housingRatio > (userPersona === 'student' ? 40 : 30)) {
    insights.push({
      type: 'warning',
      title: 'High Housing Costs',
      message: userPersona === 'student' 
        ? 'Your housing costs are high for a student budget. Consider roommates or cheaper options.'
        : 'Housing exceeds the recommended 30% of income. Consider refinancing or downsizing.',
      icon: AlertTriangle,
      color: 'text-yellow-600 bg-yellow-50'
    });
  }

  // Savings rate insight
  if (savingsRate >= (userPersona === 'student' ? 10 : 20)) {
    insights.push({
      type: 'success',
      title: 'Great Savings Rate',
      message: userPersona === 'student'
        ? "You're doing amazing! Keep building that savings habit."
        : 'Excellent savings discipline. Consider increasing investment allocation.',
      icon: CheckCircle,
      color: 'text-green-600 bg-green-50'
    });
  } else {
    insights.push({
      type: 'improvement',
      title: 'Boost Your Savings',
      message: userPersona === 'student'
        ? 'Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings.'
        : 'Aim for a 20% savings rate. Review discretionary spending categories.',
      icon: TrendingUp,
      color: 'text-blue-600 bg-blue-50'
    });
  }

  // Entertainment spending insight
  const entertainmentRatio = (financialData.expenseBreakdown.entertainment / financialData.monthlyIncome) * 100;
  if (entertainmentRatio > (userPersona === 'student' ? 15 : 10)) {
    insights.push({
      type: 'warning',
      title: 'Entertainment Spending',
      message: userPersona === 'student'
        ? 'Entertainment is eating into your budget. Try free campus activities!'
        : 'Consider reducing entertainment expenses to optimize your savings rate.',
      icon: AlertTriangle,
      color: 'text-orange-600 bg-orange-50'
    });
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Spending Insights</h2>
      
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className={`rounded-lg p-4 ${insight.color.split(' ')[1]}`}>
            <div className="flex items-start space-x-3">
              <div className={`rounded-full p-1 ${insight.color.split(' ')[1]}`}>
                <insight.icon className={`h-5 w-5 ${insight.color.split(' ')[0]}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{insight.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {insight.message}
                </p>
              </div>
            </div>
          </div>
        ))}

        {insights.length === 0 && (
          <div className="text-center py-8">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Looking Good!</h3>
            <p className="text-gray-600">
              Your spending patterns are healthy. Keep up the great work!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpendingInsights;