import React, { useState } from 'react';
import { User } from '../types';
import { ShieldCheck, UserCheck, Lock, Mail, ArrowRight, Building2, Sparkles, CheckCircle2 } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onCancel?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onCancel }) => {
  const [roleTab, setRoleTab] = useState<'admin' | 'customer'>('admin');
  const [email, setEmail] = useState('admin@propvista.com');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');

  const handlePresetLogin = (selectedRole: 'admin' | 'customer') => {
    if (selectedRole === 'admin') {
      onLogin({
        id: 'usr-admin-1',
        name: 'Alex Rivera',
        email: 'alex.rivera@propvista.com',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
        title: 'Senior Administrator & System Owner',
        company: 'PropVista CRM Core',
      });
    } else {
      onLogin({
        id: 'usr-cust-1',
        name: 'Sarah Jenkins',
        email: 'sarah.j@example.com',
        role: 'customer',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        title: 'Verified Home Buyer',
        company: 'Private Buyer',
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    handlePresetLogin(roleTab);
  };

  return (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background Decor Shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-stone-800 overflow-hidden relative z-10 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header Banner */}
        <div className="bg-stone-950 p-6 text-white text-center border-b border-stone-800 space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center shadow-lg text-white">
            <Building2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black tracking-tight">PropVista CRM Authentication</h2>
          <p className="text-xs text-stone-400">
            Select access portal or enter credentials below
          </p>
        </div>

        {/* Access Role Toggle Tabs */}
        <div className="p-4 bg-stone-50 border-b border-stone-200">
          <div className="grid grid-cols-2 gap-2 bg-stone-200/80 p-1 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setRoleTab('admin');
                setEmail('admin@propvista.com');
              }}
              className={`py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                roleTab === 'admin'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>Admin Portal</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setRoleTab('customer');
                setEmail('sarah.j@example.com');
              }}
              className={`py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                roleTab === 'customer'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>Customer Portal</span>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Quick Demo 1-Click Login Cards */}
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 block">
              Quick 1-Click Persona Access
            </span>

            {roleTab === 'admin' ? (
              <button
                type="button"
                onClick={() => handlePresetLogin('admin')}
                className="w-full text-left p-3 rounded-2xl bg-indigo-50/80 border border-indigo-200 hover:bg-indigo-100/80 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                    alt="Alex Rivera"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-400"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1">
                      Alex Rivera <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.2 rounded font-bold">Admin</span>
                    </h4>
                    <p className="text-[11px] text-stone-500">Access Admin Command Center & Controls</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-600 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handlePresetLogin('customer')}
                className="w-full text-left p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 hover:bg-emerald-100/80 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                    alt="Sarah Jenkins"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1">
                      Sarah Jenkins <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.2 rounded font-bold">Customer</span>
                    </h4>
                    <p className="text-[11px] text-stone-500">Access Wishlist, Inquiries & AI Search</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-stone-200 w-full" />
            <span className="bg-white px-3 text-[10px] font-bold text-stone-400 uppercase tracking-widest absolute">
              or enter credentials
            </span>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {error && (
              <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block font-bold text-stone-700 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium"
                  required
                />
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium"
                  required
                />
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Sign In as {roleTab === 'admin' ? 'Admin' : 'Customer'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {onCancel && (
            <button
              onClick={onCancel}
              className="w-full text-center text-xs text-stone-500 hover:text-stone-900 font-medium"
            >
              Continue without signing in
            </button>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3 bg-stone-100 text-center text-[10px] text-stone-500 border-t border-stone-200">
          Role-Based Access System: Admin pages are strictly restricted to verified Administrators.
        </div>

      </div>
    </div>
  );
};
