import React from 'react';
import { FinancialData, UserPersona } from '../types';
import BudgetOverview from './dashboard/BudgetOverview';
import SpendingInsights from './dashboard/SpendingInsights';
import FinancialGoals from './dashboard/FinancialGoals';
import ExpenseChart from './dashboard/ExpenseChart';

interface DashboardProps {
  financialData: FinancialData;
  userPersona: UserPersona;
}

const Dashboard: React.FC<DashboardProps> = ({ financialData, userPersona }) => {
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Financial Dashboard
        </h1>
        <p className="text-gray-600">
          {userPersona === 'student' 
            ? "Track your spending and build healthy money habits"
            : "Comprehensive overview of your financial position and performance"
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <BudgetOverview financialData={financialData} userPersona={userPersona} />
          <ExpenseChart financialData={financialData} userPersona={userPersona} />
        </div>
        
        <div className="space-y-6">
          <SpendingInsights financialData={financialData} userPersona={userPersona} />
          <FinancialGoals financialData={financialData} userPersona={userPersona} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;