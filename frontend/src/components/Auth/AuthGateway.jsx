import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { Shield, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AuthGateway({ requiredRole = 'user' }) {
  const { login } = useSystem();
  const [roleTab, setRoleTab] = useState(requiredRole);
  const [email, setEmail] = useState(roleTab === 'admin' ? 'admin@parksentinel.io' : 'ananda@parksentinel.io');
  const [password, setPassword] = useState('••••••••');

  const handleTabChange = (role) => {
    setRoleTab(role);
    setEmail(role === 'admin' ? 'admin@parksentinel.io' : 'ananda@parksentinel.io');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(roleTab);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[350px] w-[350px] rounded-full bg-park-mint/40 blur-3xl" />
      
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 p-8 shadow-xl shadow-slate-100/50">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-park-navy text-white shadow-sm mb-4">
            <Shield className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-park-navy">Sentinel Node Authentication</h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Please authorize your credentials to access the node dashboards.</p>
        </div>

        {/* Roles Tab Selector */}
        <div className="flex border-b border-slate-100 mb-6 font-semibold text-xs">
          <button
            onClick={() => handleTabChange('user')}
            className={`flex-1 pb-3 text-center transition-colors cursor-pointer border-b-2 ${
              roleTab === 'user' ? 'border-park-green text-park-navy font-bold' : 'border-transparent text-slate-400'
            }`}
          >
            User Portal
          </button>
          <button
            onClick={() => handleTabChange('admin')}
            className={`flex-1 pb-3 text-center transition-colors cursor-pointer border-b-2 ${
              roleTab === 'admin' ? 'border-park-green text-park-navy font-bold' : 'border-transparent text-slate-400'
            }`}
          >
            Admin Control
          </button>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-xs font-semibold text-slate-400">
          <div>
            <label className="block mb-1.5 uppercase tracking-wider">Node Registry Email</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                {roleTab === 'admin' ? <ShieldCheck className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </span>
              <input
                type="email"
                readOnly
                value={email}
                className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-park-navy focus:outline-none cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1.5 uppercase tracking-wider">Access Token / Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type="password"
                readOnly
                value={password}
                className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-park-navy focus:outline-none cursor-not-allowed"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-park-navy hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-park-navy/10 transition-colors cursor-pointer text-sm mt-8"
          >
            <span>Sign In as {roleTab === 'admin' ? 'Administrator' : 'Ananda'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Simulated credentials note */}
        <div className="mt-6 text-center text-[10px] text-slate-400 font-medium">
          Note: This is a secure mock demo. Credentials are pre-configured. Just click Sign In to test.
        </div>

      </div>
    </div>
  );
}
