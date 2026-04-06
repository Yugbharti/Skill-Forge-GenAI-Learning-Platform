import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { Bot, X, Send, Loader2 } from 'lucide-react';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: "Greetings Traveler! I am the Guildmaster. Need guidance on your quest?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const location = useLocation();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Intelligently Determine RPG context from URL
      const pathParts = location.pathname.split('/');
      const roadmapId = (pathParts[1] === 'roadmap' && pathParts[2]) ? pathParts[2] : null;

      const res = await axios.post('http://localhost:5000/api/chat', {
        message: userMessage,
        history: messages,
        roadmapId: roadmapId
      });

      setMessages([...newMessages, { role: 'bot', content: res.data.reply }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'bot', content: "The connection to the Guildmaster was severed. Please try again." }]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-vt323">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="pixel-btn-primary p-4 flex items-center justify-center shadow-pixel-dark rounded-none"
        >
          <Bot className="w-8 h-8 text-black dark:text-white animate-pulse" />
        </button>
      ) : (
        <div className="pixel-panel flex flex-col w-80 md:w-96 h-[30rem] shadow-pixel-dark">
          {/* Header */}
          <div className="bg-mc-darkGreen p-3 flex justify-between items-center border-b-4 border-gray-900">
            <div className="flex items-center gap-2 text-white">
              <Bot className="w-6 h-6" />
              <span className="font-pixel text-xs uppercase tracking-wider mt-1 text-white">Guildmaster</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-red-400 active:translate-y-px">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-100 dark:bg-[#1a1c29] space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 text-xl leading-tight border-2 border-gray-900 ${
                  msg.role === 'user' 
                    ? 'bg-mc-gold text-black' 
                    : 'bg-white dark:bg-gray-800 text-black dark:text-white'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-gray-800 p-3 border-2 border-gray-900 flex gap-2 items-center">
                  <Loader2 className="w-4 h-4 animate-spin text-mc-green" />
                  <span className="font-pixel text-[10px] text-gray-500 uppercase">Consulting...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} className="p-3 bg-gray-200 dark:bg-mc-obsidian border-t-4 border-gray-900 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for guidance..."
              className="flex-1 bg-white dark:bg-black font-vt323 text-xl px-2 py-1 outline-none border-2 border-gray-400 dark:border-gray-700 text-black dark:text-white"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="bg-mc-green hover:brightness-110 active:translate-y-px border-2 border-gray-900 px-3 flex items-center justify-center disabled:opacity-50"
            >
              <Send className="w-5 h-5 text-black" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
