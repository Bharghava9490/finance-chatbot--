import React from 'react';
import { PiggyBank, Calculator, TrendingUp, Receipt } from 'lucide-react';
import { UserPersona } from '../types';

interface TopicSuggestionsProps {
  userPersona: UserPersona;
  onTopicClick: (topic: string) => void;
}

const TopicSuggestions: React.FC<TopicSuggestionsProps> = ({ userPersona, onTopicClick }) => {
  const studentSuggestions = [
    {
      icon: PiggyBank,
      title: "Emergency Fund",
      question: "How much should I save for emergencies as a student?",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: Calculator,
      title: "Student Budget",
      question: "Help me create a budget for college expenses",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Start Investing",
      question: "How can I start investing with little money?",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Receipt,
      title: "Student Loans",
      question: "What's the best strategy for paying off student loans?",
      color: "bg-orange-50 text-orange-600"
    }
  ];

  const professionalSuggestions = [
    {
      icon: TrendingUp,
      title: "Portfolio Analysis",
      question: "Analyze my current investment portfolio performance",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: Receipt,
      title: "Tax Optimization",
      question: "What tax strategies should I consider for this year?",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: PiggyBank,
      title: "Retirement Planning",
      question: "How much should I contribute to my 401(k) this year?",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Calculator,
      title: "Debt Strategy",
      question: "What's the best approach to pay off my mortgage early?",
      color: "bg-orange-50 text-orange-600"
    }
  ];

  const suggestions = userPersona === 'student' ? studentSuggestions : professionalSuggestions;

  return (
    <div className="animate-fade-in">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
        Popular {userPersona === 'student' ? 'Student' : 'Professional'} Topics
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onTopicClick(suggestion.question)}
            className="text-left p-4 bg-white rounded-lg border border-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-start space-x-3">
              <div className={`rounded-lg p-2 ${suggestion.color} group-hover:scale-105 transition-transform`}>
                <suggestion.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">{suggestion.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {suggestion.question}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TopicSuggestions;