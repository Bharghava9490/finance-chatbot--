import React from 'react';
import { MessageSquare, BarChart3, User, LogOut } from 'lucide-react';
import { UserPersona } from '../types';

interface HeaderProps {
  userPersona: UserPersona;
  currentView: 'chat' | 'dashboard';
  onViewChange: (view: 'chat' | 'dashboard') => void;
  onPersonaChange: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  userPersona, 
  currentView, 
  onViewChange, 
  onPersonaChange 
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-blue-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">FinanceAI</h1>
            </div>
            
            <div className="hidden sm:flex items-center space-x-1 bg-blue-50 rounded-lg p-1">
              <button
                onClick={() => onViewChange('chat')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  currentView === 'chat'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-blue-600 hover:bg-blue-100'
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                <span>Chat</span>
              </button>
              <button
                onClick={() => onViewChange('dashboard')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  currentView === 'dashboard'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-blue-600 hover:bg-blue-100'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-blue-50 rounded-lg px-3 py-2">
              <User className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 capitalize">
                {userPersona}
              </span>
            </div>
            
            <button
              onClick={onPersonaChange}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
              title="Switch user type"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile navigation */}
      <div className="sm:hidden border-t border-blue-200 bg-white/95">
        <div className="flex">
          <button
            onClick={() => onViewChange('chat')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-all ${
              currentView === 'chat'
                ? 'bg-blue-600 text-white'
                : 'text-blue-600 hover:bg-blue-50'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>Chat</span>
          </button>
          <button
            onClick={() => onViewChange('dashboard')}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-all ${
              currentView === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'text-blue-600 hover:bg-blue-50'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;