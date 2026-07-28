import React, { useState } from 'react';
import { BellRing, Plus, SwitchCamera, CheckCircle2, AlertTriangle, Mail, MessageSquare, Zap, ShieldAlert, Sparkles } from 'lucide-react';

interface NotificationRule {
  id: string;
  name: string;
  triggerEvent: string;
  channel: 'Email & SMS' | 'Push Notification' | 'Webhook';
  recipientRole: 'Assignee Agent' | 'Admin Team' | 'Customer VIP';
  status: 'Active' | 'Paused';
  aiTriggerEnabled: boolean;
}

const INITIAL_RULES: NotificationRule[] = [
  {
    id: 'rule-1',
    name: 'High-Value Lead Assignment Alert',
    triggerEvent: 'Lead budget exceeding $5,000,000 created',
    channel: 'Email & SMS',
    recipientRole: 'Assignee Agent',
    status: 'Active',
    aiTriggerEnabled: true,
  },
  {
    id: 'rule-2',
    name: 'Instant Tour Request Notification',
    triggerEvent: 'Customer books schedule visit on property',
    channel: 'Email & SMS',
    recipientRole: 'Assignee Agent',
    status: 'Active',
    aiTriggerEnabled: false,
  },
  {
    id: 'rule-3',
    name: 'Price Drop Wishlist Match Trigger',
    triggerEvent: 'Property price reduced by > 3%',
    channel: 'Push Notification',
    recipientRole: 'Customer VIP',
    status: 'Active',
    aiTriggerEnabled: true,
  },
  {
    id: 'rule-4',
    name: 'AI Chatbot Qualification Handoff',
    triggerEvent: 'Gemini Chatbot qualifies customer intent as "Immediate Buyer"',
    channel: 'Email & SMS',
    recipientRole: 'Admin Team',
    status: 'Active',
    aiTriggerEnabled: true,
  },
];

export const AdminNotificationRulesView: React.FC = () => {
  const [rules, setRules] = useState<NotificationRule[]>(INITIAL_RULES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRule, setNewRule] = useState({
    name: '',
    triggerEvent: 'New lead submitted form',
    channel: 'Email & SMS' as NotificationRule['channel'],
    recipientRole: 'Assignee Agent' as NotificationRule['recipientRole'],
    aiTriggerEnabled: true,
  });

  const toggleRuleStatus = (id: string) => {
    setRules(
      rules.map((r) => {
        if (r.id === id) {
          return {
            ...r,
            status: r.status === 'Active' ? 'Paused' : 'Active',
          };
        }
        return r;
      })
    );
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRule.name) return;

    const ruleItem: NotificationRule = {
      id: `rule-${Date.now()}`,
      name: newRule.name,
      triggerEvent: newRule.triggerEvent,
      channel: newRule.channel,
      recipientRole: newRule.recipientRole,
      status: 'Active',
      aiTriggerEnabled: newRule.aiTriggerEnabled,
    };

    setRules([ruleItem, ...rules]);
    setShowAddModal(false);
    setNewRule({
      name: '',
      triggerEvent: 'New lead submitted form',
      channel: 'Email & SMS',
      recipientRole: 'Assignee Agent',
      aiTriggerEnabled: true,
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            Automated Alert & Notification Engine
          </span>
          <h2 className="text-2xl font-black tracking-tight">Notification Trigger Rules</h2>
          <p className="text-xs text-stone-400 mt-1">
            Configure real-time trigger rules for lead alerts, price drops, tour bookings, and AI qualification updates.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Notification Rule</span>
        </button>
      </div>

      {/* Rules Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4 hover:border-stone-400 transition-all flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-amber-50 text-amber-600 rounded-2xl">
                    <BellRing className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-base text-stone-900">{rule.name}</h3>
                    {rule.aiTriggerEnabled && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full border border-purple-200 mt-0.5">
                        <Sparkles className="w-2.5 h-2.5 text-purple-500" />
                        AI Trigger Active
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => toggleRuleStatus(rule.id)}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all border ${
                    rule.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-stone-100 text-stone-600 border-stone-200'
                  }`}
                >
                  {rule.status}
                </button>
              </div>

              <div className="bg-stone-50 p-3 rounded-2xl border border-stone-100 text-xs font-medium space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-400 block">
                  Event Trigger
                </span>
                <p className="font-bold text-stone-900">{rule.triggerEvent}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-stone-600 pt-3 border-t border-stone-100 font-semibold">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-indigo-500" />
                {rule.channel}
              </span>
              <span className="text-stone-500">Target: {rule.recipientRole}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-stone-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-black text-lg text-stone-900">Create Notification Rule</h3>
              <button onClick={() => setShowAddModal(false)} className="text-stone-400 hover:text-stone-700 font-bold">✕</button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-3 text-xs font-medium">
              <div>
                <label className="block text-stone-700 font-bold mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Instant VIP Tour Request SMS"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Trigger Event</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Customer requests immediate video walk-through"
                  value={newRule.triggerEvent}
                  onChange={(e) => setNewRule({ ...newRule, triggerEvent: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Delivery Channel</label>
                  <select
                    value={newRule.channel}
                    onChange={(e) => setNewRule({ ...newRule, channel: e.target.value as any })}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                  >
                    <option value="Email & SMS">Email & SMS</option>
                    <option value="Push Notification">Push Notification</option>
                    <option value="Webhook">Webhook Integration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Recipient Target</label>
                  <select
                    value={newRule.recipientRole}
                    onChange={(e) => setNewRule({ ...newRule, recipientRole: e.target.value as any })}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                  >
                    <option value="Assignee Agent">Assignee Agent</option>
                    <option value="Admin Team">Admin Team</option>
                    <option value="Customer VIP">Customer VIP</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="aiTrigger"
                  checked={newRule.aiTriggerEnabled}
                  onChange={(e) => setNewRule({ ...newRule, aiTriggerEnabled: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="aiTrigger" className="text-stone-800 font-bold">
                  Enable Gemini AI Smart Trigger Detection
                </label>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md"
                >
                  Save Trigger Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
