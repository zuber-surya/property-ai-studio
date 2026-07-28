import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Sparkles, X, Send, Bot, User, RefreshCw, MessageSquare } from 'lucide-react';

interface AIChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen?: () => void;
  onSelectPropertyFromChat?: (propertyId: string) => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ isOpen, onClose, onOpen }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Hello! I am EstateIntelligence AI. Tell me what kind of property or loan advice you are looking for today.',
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'I analyzed your request. Let me know if you need specific property specs or tour booking!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'I am currently processing high volume. You can browse our active property inventory directly in the Properties tab!',
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onOpen || onClose}
        className="fixed bottom-6 right-6 z-50 group bg-stone-900 hover:bg-stone-800 text-white p-3.5 sm:px-5 sm:py-3 rounded-full shadow-2xl border border-stone-700/80 flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        title="Open AI Chat Assistant"
        id="floating-ai-assistant-btn"
      >
        <div className="relative flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 via-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-md">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 border-2 border-stone-900 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 border-2 border-stone-900 rounded-full" />
        </div>
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs font-black tracking-tight leading-none text-white">
            Ask AI Assistant
          </span>
          <span className="text-[10px] text-amber-400 font-bold mt-0.5">
            Gemini Property Engine
          </span>
        </div>
        <MessageSquare className="w-4 h-4 text-stone-400 group-hover:text-white transition-colors ml-0.5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] h-[540px] bg-white rounded-3xl shadow-2xl border border-stone-200 z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
      
      {/* Header */}
      <div className="bg-stone-900 text-white p-4 flex items-center justify-between border-b border-stone-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-tight">EstateIntelligence AI</h4>
            <p className="text-[10px] text-stone-400">Powered by Gemini 3.6 Flash</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 text-stone-400 hover:text-white rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-grow p-4 overflow-y-auto space-y-3.5 bg-stone-50 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-6 h-6 rounded-full bg-stone-900 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-stone-900 text-white font-medium rounded-tr-none'
                  : 'bg-white border border-stone-200 text-stone-800 shadow-2xs rounded-tl-none'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
              <span className="text-[9px] opacity-50 block mt-1 text-right">{msg.timestamp}</span>
            </div>

            {msg.sender === 'user' && (
              <div className="w-6 h-6 rounded-full bg-stone-200 text-stone-700 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-stone-400 text-xs italic">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600" />
            <span>AI is analyzing properties...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="p-2 bg-stone-100 border-t border-stone-200 flex gap-1.5 overflow-x-auto text-[10px] shrink-0">
        <button
          onClick={() => handleSend('Show me properties under $2M with private pool')}
          className="px-2.5 py-1 bg-white hover:bg-stone-200 text-stone-700 font-semibold rounded-full border border-stone-200 shrink-0"
        >
          ✨ Under $2M + Pool
        </button>
        <button
          onClick={() => handleSend('Explain mortgage rates for 30yr fixed')}
          className="px-2.5 py-1 bg-white hover:bg-stone-200 text-stone-700 font-semibold rounded-full border border-stone-200 shrink-0"
        >
          💡 Loan Rates Info
        </button>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white border-t border-stone-200 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          placeholder="Ask AI property questions..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-grow px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2 bg-stone-900 text-white hover:bg-stone-800 rounded-xl disabled:opacity-40 transition-colors shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
