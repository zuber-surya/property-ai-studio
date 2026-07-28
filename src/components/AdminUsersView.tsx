import React, { useState } from 'react';
import { Users, ShieldCheck, Mail, Calendar, Search, UserCheck, Shield, CheckCircle2, Lock } from 'lucide-react';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'Customer' | 'VIP Buyer' | 'Agent' | 'Admin';
  status: 'Verified' | 'Pending Verification' | 'Suspended';
  createdAt: string;
  lastActive: string;
  savedCount: number;
}

const INITIAL_USERS: UserRecord[] = [
  {
    id: 'usr-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    role: 'VIP Buyer',
    status: 'Verified',
    createdAt: 'Sep 14, 2026',
    lastActive: 'Just now',
    savedCount: 4,
  },
  {
    id: 'usr-2',
    name: 'Alex Rivera',
    email: 'alex.rivera@techcorp.io',
    role: 'Customer',
    status: 'Verified',
    createdAt: 'Oct 02, 2026',
    lastActive: '2 hours ago',
    savedCount: 2,
  },
  {
    id: 'usr-3',
    name: 'Marcus Vance',
    email: 'mvance@luxuryassets.com',
    role: 'VIP Buyer',
    status: 'Verified',
    createdAt: 'Aug 21, 2026',
    lastActive: 'Yesterday',
    savedCount: 7,
  },
  {
    id: 'usr-4',
    name: 'Chloe Bennett',
    email: 'chloe.b@gmail.com',
    role: 'Customer',
    status: 'Pending Verification',
    createdAt: 'Oct 18, 2026',
    lastActive: '3 days ago',
    savedCount: 1,
  },
  {
    id: 'usr-5',
    name: 'Admin Director',
    email: 'admin@estateintel.com',
    role: 'Admin',
    status: 'Verified',
    createdAt: 'Jan 01, 2026',
    lastActive: 'Active session',
    savedCount: 0,
  },
];

export const AdminUsersView: React.FC = () => {
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleUserVerification = (id: string) => {
    setUsers(
      users.map((u) => {
        if (u.id === id) {
          return {
            ...u,
            status: u.status === 'Verified' ? 'Pending Verification' : 'Verified',
          };
        }
        return u;
      })
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            Account & Role Administration
          </span>
          <h2 className="text-2xl font-black tracking-tight">User Directory & Verification</h2>
          <p className="text-xs text-stone-400 mt-1">
            Manage buyer portal accounts, verification flags, security access, and activity logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-stone-800 border border-stone-700 text-indigo-300 font-bold text-xs rounded-xl">
            Total Users: {users.length}
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search users by name, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          {['All', 'Customer', 'VIP Buyer', 'Agent', 'Admin'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                roleFilter === r
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* User Records Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-extrabold uppercase tracking-wider">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Joined Date</th>
                <th className="p-4">Last Active</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium text-stone-800">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-stone-800 to-indigo-900 text-white flex items-center justify-center font-black text-xs">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-bold text-stone-900 block">{u.name}</span>
                        <span className="text-[11px] text-stone-500">{u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${
                        u.role === 'Admin'
                          ? 'bg-purple-50 text-purple-800 border-purple-200'
                          : u.role === 'VIP Buyer'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-stone-100 text-stone-700 border-stone-200'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                        u.status === 'Verified'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-stone-500">{u.createdAt}</td>
                  <td className="p-4 text-stone-500">{u.lastActive}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleUserVerification(u.id)}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-[11px] font-bold transition-colors"
                    >
                      Toggle Verify
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
