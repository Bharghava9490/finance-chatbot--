import React from 'react';
import { GraduationCap, Briefcase, MessageSquare } from 'lucide-react';
import { UserPersona } from '../types';

interface PersonaSelectionProps {
  onPersonaSelect: (persona: UserPersona) => void;
}

const PersonaSelection: React.FC<PersonaSelectionProps> = ({ onPersonaSelect }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <MessageSquare className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to FinanceAI
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Your intelligent financial companion powered by advanced AI. 
            Let's personalize your experience based on your current life stage.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div
            onClick={() => onPersonaSelect('student')}
            className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-blue-100 hover:border-blue-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-50 group-hover:bg-blue-100 rounded-full p-6 mb-6 transition-colors">
                <GraduationCap className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Student</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Perfect for college students, recent graduates, or young adults just starting their financial journey. 
                Get casual, easy-to-understand advice on budgeting, student loans, and building good money habits.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>• Student loan management</p>
                <p>• Basic budgeting tips</p>
                <p>• Emergency fund building</p>
                <p>• Entry-level investment advice</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => onPersonaSelect('professional')}
            className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-blue-100 hover:border-blue-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-teal-50 group-hover:bg-teal-100 rounded-full p-6 mb-6 transition-colors">
                <Briefcase className="h-12 w-12 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Professional</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Designed for working professionals seeking advanced financial strategies. 
                Receive comprehensive guidance on investments, tax optimization, retirement planning, and wealth building.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>• Investment portfolio optimization</p>
                <p>• Tax strategy planning</p>
                <p>• Retirement planning</p>
                <p>• Advanced financial analysis</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            You can switch between personas anytime using the profile icon in the header.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PersonaSelection;