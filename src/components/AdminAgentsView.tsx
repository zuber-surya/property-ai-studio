import React, { useState } from 'react';
import { Briefcase, UserPlus, Star, Phone, Mail, Building2, TrendingUp, Search, CheckCircle2, Award } from 'lucide-react';

interface AgentItem {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  rating: number;
  dealsClosed: number;
  activeListings: number;
  totalVolume: string;
  avatar: string;
  specialization: string;
  status: 'Active' | 'On Tour' | 'Away';
}

const INITIAL_AGENTS: AgentItem[] = [
  {
    id: 'agent-1',
    name: 'Sarah Jenkins',
    role: 'Senior Luxury Director',
    email: 'sarah.j@estateintel.com',
    phone: '(305) 892-4410',
    rating: 4.9,
    dealsClosed: 42,
    activeListings: 14,
    totalVolume: '$38.5M',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    specialization: 'Miami Waterfront & Luxury Condos',
    status: 'Active',
  },
  {
    id: 'agent-2',
    name: 'Michael Chang',
    role: 'Tech Real Estate Specialist',
    email: 'michael.c@estateintel.com',
    phone: '(415) 302-8820',
    rating: 4.8,
    dealsClosed: 29,
    activeListings: 9,
    totalVolume: '$26.1M',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    specialization: 'Silicon Valley Smart Homes & Villas',
    status: 'Active',
  },
  {
    id: 'agent-3',
    name: 'Elena Rostova',
    role: 'Commercial & High-Rise Advisor',
    email: 'elena.r@estateintel.com',
    phone: '(212) 490-1123',
    rating: 5.0,
    dealsClosed: 58,
    activeListings: 18,
    totalVolume: '$64.2M',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    specialization: 'Penthouses & High-Rise Commercial',
    status: 'On Tour',
  },
  {
    id: 'agent-4',
    name: 'David Miller',
    role: 'Residential Listing Consultant',
    email: 'david.m@estateintel.com',
    phone: '(512) 789-3301',
    rating: 4.7,
    dealsClosed: 21,
    activeListings: 7,
    totalVolume: '$14.8M',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    specialization: 'Suburban Luxury & Eco Townhomes',
    status: 'Away',
  },
];

export const AdminAgentsView: React.FC = () => {
  const [agents, setAgents] = useState<AgentItem[]>(INITIAL_AGENTS);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAgent, setNewAgent] = useState({
    name: '',
    role: 'Real Estate Advisor',
    email: '',
    phone: '',
    specialization: 'Residential Luxury',
  });

  const filteredAgents = agents.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.specialization.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgent.name || !newAgent.email) return;

    const item: AgentItem = {
      id: `agent-${Date.now()}`,
      name: newAgent.name,
      role: newAgent.role,
      email: newAgent.email,
      phone: newAgent.phone || '(555) 123-4567',
      rating: 5.0,
      dealsClosed: 0,
      activeListings: 1,
      totalVolume: '$0',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      specialization: newAgent.specialization,
      status: 'Active',
    };

    setAgents([item, ...agents]);
    setShowAddModal(false);
    setNewAgent({
      name: '',
      role: 'Real Estate Advisor',
      email: '',
      phone: '',
      specialization: 'Residential Luxury',
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            Agent Management Roster
          </span>
          <h2 className="text-2xl font-black tracking-tight">Agent Directory & Performance</h2>
          <p className="text-xs text-stone-400 mt-1">
            Manage real estate brokers, performance ratings, active listings, and deal volumes.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add New Agent</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search agents by name, email, specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="text-xs text-stone-500 font-bold">
          Total Agents: <span className="text-stone-900">{agents.length}</span>
        </div>
      </div>

      {/* Agents Roster Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAgents.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs hover:border-stone-400 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={agent.avatar}
                  alt={agent.name}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-400 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base text-stone-900">{agent.name}</h3>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                        agent.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : agent.status === 'On Tour'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-stone-100 text-stone-600 border-stone-200'
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-indigo-600">{agent.role}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">{agent.specialization}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-full text-xs font-black">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{agent.rating}</span>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 bg-stone-50 p-3 rounded-2xl border border-stone-100 text-center text-xs">
              <div>
                <span className="text-[10px] text-stone-500 block font-semibold">Active Listings</span>
                <span className="font-black text-stone-900 text-sm">{agent.activeListings}</span>
              </div>
              <div className="border-x border-stone-200">
                <span className="text-[10px] text-stone-500 block font-semibold">Deals Closed</span>
                <span className="font-black text-emerald-600 text-sm">{agent.dealsClosed}</span>
              </div>
              <div>
                <span className="text-[10px] text-stone-500 block font-semibold">Total Volume</span>
                <span className="font-black text-blue-600 text-sm">{agent.totalVolume}</span>
              </div>
            </div>

            {/* Contact info */}
            <div className="flex items-center justify-between text-xs text-stone-600 pt-2 border-t border-stone-100">
              <span className="flex items-center gap-1.5 font-medium">
                <Phone className="w-3.5 h-3.5 text-stone-400" />
                {agent.phone}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Mail className="w-3.5 h-3.5 text-stone-400" />
                {agent.email}
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* Add Agent Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-stone-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-black text-lg text-stone-900">Add New Agent</h3>
              <button onClick={() => setShowAddModal(false)} className="text-stone-400 hover:text-stone-700 font-bold">✕</button>
            </div>

            <form onSubmit={handleAddAgent} className="space-y-3 text-xs font-medium">
              <div>
                <label className="block text-stone-700 font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jessica Miller"
                  value={newAgent.name}
                  onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Role Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Luxury Specialist"
                  value={newAgent.role}
                  onChange={(e) => setNewAgent({ ...newAgent, role: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="jessica@estateintel.com"
                  value={newAgent.email}
                  onChange={(e) => setNewAgent({ ...newAgent, email: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="(305) 555-0192"
                  value={newAgent.phone}
                  onChange={(e) => setNewAgent({ ...newAgent, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Specialization</label>
                <input
                  type="text"
                  placeholder="e.g. Bayfront Penthouse & Waterfront"
                  value={newAgent.specialization}
                  onChange={(e) => setNewAgent({ ...newAgent, specialization: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold"
                />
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
                  Create Agent Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
