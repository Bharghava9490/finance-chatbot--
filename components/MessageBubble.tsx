import React from 'react';
import { User, Bot } from 'lucide-react';
import { Message, UserPersona } from '../types';

interface MessageBubbleProps {
  message: Message;
  userPersona: UserPersona;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, userPersona }) => {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div className={`flex max-w-xs sm:max-w-md lg:max-w-lg ${isUser ? 'flex-row-reverse' : 'flex-row'} space-x-3`}>
        <div className={`flex-shrink-0 ${isUser ? 'ml-3' : 'mr-3'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isUser 
              ? 'bg-blue-600' 
              : userPersona === 'student' 
                ? 'bg-teal-600' 
                : 'bg-indigo-600'
          }`}>
            {isUser ? (
              <User className="h-5 w-5 text-white" />
            ) : (
              <Bot className="h-5 w-5 text-white" />
            )}
          </div>
        </div>
        
        <div className={`rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-white text-gray-900 border border-blue-100 shadow-sm'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
          <p className={`text-xs mt-2 ${
            isUser ? 'text-blue-100' : 'text-gray-500'
          }`}>
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;