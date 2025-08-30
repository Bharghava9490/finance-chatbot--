import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import PersonaSelection from './components/PersonaSelection';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import { UserPersona, Message, FinancialData } from './types';
import { mockFinancialData } from './utils/mockData';

function App() {
  const [userPersona, setUserPersona] = useState<UserPersona | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentView, setCurrentView] = useState<'chat' | 'dashboard'>('chat');
  const [financialData, setFinancialData] = useState<FinancialData>(mockFinancialData);

  useEffect(() => {
    if (userPersona) {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        content: getWelcomeMessage(userPersona),
        sender: 'bot',
        timestamp: new Date(),
        category: 'general'
      };
      setMessages([welcomeMessage]);
    }
  }, [userPersona]);

  const getWelcomeMessage = (persona: UserPersona): string => {
    if (persona === 'student') {
      return "Hey there! 👋 I'm your personal finance buddy! I'm here to help you navigate the world of money management as a student. Whether you're dealing with student loans, building your first budget, or just trying to save some cash for the weekend, I've got your back. What's on your mind financially?";
    }
    return "Good day! I'm your professional financial advisor assistant. I'm here to provide comprehensive guidance on investments, tax optimization, retirement planning, and strategic financial decisions. How may I assist you with your financial planning today?";
  };

  if (!userPersona) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <PersonaSelection onPersonaSelect={setUserPersona} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header 
        userPersona={userPersona} 
        currentView={currentView}
        onViewChange={setCurrentView}
        onPersonaChange={() => setUserPersona(null)}
      />
      
      <main className="pt-16">
        {currentView === 'chat' ? (
          <ChatInterface 
            messages={messages}
            setMessages={setMessages}
            userPersona={userPersona}
          />
        ) : (
          <Dashboard 
            financialData={financialData}
            userPersona={userPersona}
          />
        )}
      </main>
    </div>
  );
}

export default App;