import React, { useState } from 'react';
import { FAQItem } from '../types';
import {
  Sparkles,
  Bot,
  Plus,
  Edit2,
  CheckCircle2,
  X,
  Smartphone,
  Monitor,
  Tablet,
  Save,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

export const AdminAIConfigView: React.FC = () => {
  const [welcomeMessage, setWelcomeMessage] = useState(
    "Hello! I'm PropVista's AI assistant. How can I help you find your dream home today?"
  );
  const [threshold, setThreshold] = useState(3);
  const [escalateOnExplicit, setEscalateOnExplicit] = useState(true);

  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      id: 'faq-1',
      question: 'How do I schedule a tour?',
      answer: "You can click 'Schedule Visit' on any property page to book an in-person or virtual slot.",
    },
    {
      id: 'faq-2',
      question: 'Do you offer virtual showings?',
      answer: "Yes, select the 'Virtual Tour' option during the scheduling process.",
    },
    {
      id: 'faq-3',
      question: 'What documents are needed for rental?',
      answer: 'Proof of income, ID, and 3 months of bank statements are standard.',
    },
  ]);

  const [newQ, setNewQ] = useState('');
  const [newA, setNewA] = useState('');
  const [isAddingFAQ, setIsAddingFAQ] = useState(false);

  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile' | 'tablet'>('desktop');
  const [showToast, setShowToast] = useState(false);

  const handleSaveAll = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleAddFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (newQ.trim() && newA.trim()) {
      setFaqs([
        ...faqs,
        {
          id: `faq-${Date.now()}`,
          question: newQ,
          answer: newA,
        },
      ]);
      setNewQ('');
      setNewA('');
      setIsAddingFAQ(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-stone-800 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <div className="text-xs">
            <p className="font-bold">AI Settings Saved</p>
            <p className="text-stone-400 text-[11px]">Changes are now live across chatbot channels.</p>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block mb-1">
            Gemini Assistant Trainer
          </span>
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">
            AI Chatbot Configuration
          </h2>
          <p className="text-xs text-stone-500">
            Customize greetings, training FAQs, and human escalation thresholds.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all"
        >
          <Save className="w-4 h-4 text-amber-400" />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs">
        
        {/* Left Column (7 cols): Configuration Forms */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Greeting */}
          <section className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-purple-600 font-bold text-sm">
              <Bot className="w-5 h-5" />
              <h3 className="text-stone-900">Welcome Greeting</h3>
            </div>

            <div>
              <label className="block font-bold text-stone-800 mb-1">
                Initial Welcome Message
              </label>
              <textarea
                rows={3}
                value={welcomeMessage}
                onChange={(e) => setWelcomeMessage(e.target.value)}
                className="w-full p-3 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium text-xs"
              />
              <p className="text-[11px] text-stone-400 mt-1">
                This message triggers automatically when the user opens the chat widget.
              </p>
            </div>
          </section>

          {/* Section 2: FAQ Library */}
          <section className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                FAQ Knowledge Base
              </h3>
              <button
                onClick={() => setIsAddingFAQ(!isAddingFAQ)}
                className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
              >
                <Plus className="w-4 h-4" />
                <span>Add FAQ</span>
              </button>
            </div>

            {isAddingFAQ && (
              <form onSubmit={handleAddFAQ} className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-3">
                <input
                  type="text"
                  placeholder="Question (e.g. Do you accept pets?)"
                  value={newQ}
                  onChange={(e) => setNewQ(e.target.value)}
                  required
                  className="w-full p-2.5 bg-white border border-indigo-200 rounded-xl focus:outline-none"
                />
                <textarea
                  rows={2}
                  placeholder="Answer (e.g. Yes, pet policies depend on the landlord...)"
                  value={newA}
                  onChange={(e) => setNewA(e.target.value)}
                  required
                  className="w-full p-2.5 bg-white border border-indigo-200 rounded-xl focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingFAQ(false)}
                    className="px-3 py-1.5 font-bold text-stone-600 hover:text-stone-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs"
                  >
                    Save FAQ
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-stone-900">Q: {faq.question}</p>
                    <p className="text-stone-600 text-[11px]">A: {faq.answer}</p>
                  </div>
                  <button
                    onClick={() => setFaqs(faqs.filter((f) => f.id !== faq.id))}
                    className="p-1 text-stone-400 hover:text-rose-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Escalation Rules */}
          <section className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              Human Escalation Rules
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-stone-900">Auto-Escalation Threshold</p>
                  <p className="text-[11px] text-stone-500">Number of unrecognized inputs before human agent handoff.</p>
                </div>

                <input
                  type="number"
                  min={1}
                  max={10}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-16 text-center py-1.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                <div>
                  <p className="font-bold text-stone-900">Escalate on explicit human request</p>
                  <p className="text-[11px] text-stone-500">Triggers when user says "Agent", "Human", or "Help".</p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={escalateOnExplicit}
                    onChange={(e) => setEscalateOnExplicit(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-stone-900" />
                </label>
              </div>
            </div>
          </section>

        </div>

        {/* Right Column (5 cols): Live Widget Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-stone-900 text-white rounded-3xl border border-stone-800 p-5 shadow-xl space-y-4 sticky top-6">
            
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="font-bold uppercase tracking-wider text-[11px] text-amber-400">
                  Live Preview Widget
                </span>
              </div>

              {/* Device switcher */}
              <div className="flex bg-stone-800 p-1 rounded-xl gap-1">
                <button
                  onClick={() => setDeviceMode('desktop')}
                  className={`p-1 rounded-lg ${deviceMode === 'desktop' ? 'bg-stone-700 text-white' : 'text-stone-400'}`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeviceMode('mobile')}
                  className={`p-1 rounded-lg ${deviceMode === 'mobile' ? 'bg-stone-700 text-white' : 'text-stone-400'}`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Simulated Chat Widget */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-stone-200 text-stone-900 text-xs">
              
              {/* Widget Header */}
              <div className="bg-stone-950 p-3 text-white flex items-center justify-between border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-white">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[11px]">PropVista AI Concierge</h5>
                    <span className="text-[9px] text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      Always Online
                    </span>
                  </div>
                </div>
              </div>

              {/* Chat Body */}
              <div className="p-3 bg-stone-50 space-y-3 min-h-[220px]">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-stone-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="p-3 bg-white rounded-2xl rounded-tl-none border border-stone-200 shadow-2xs font-medium text-stone-800 leading-relaxed text-[11px]">
                    {welcomeMessage || "Type a welcome message above..."}
                  </div>
                </div>

                {/* Animated Typing dots */}
                <div className="flex items-center gap-1 ml-8">
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce delay-150" />
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce delay-300" />
                </div>
              </div>

              {/* Chat Input Bar */}
              <div className="p-2 bg-white border-t border-stone-200 flex items-center gap-2">
                <input
                  disabled
                  placeholder="Type message..."
                  className="flex-grow px-3 py-1.5 text-[10px] bg-stone-100 rounded-xl cursor-not-allowed opacity-60"
                />
                <button disabled className="p-1.5 bg-stone-900 text-white rounded-xl opacity-60">
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
