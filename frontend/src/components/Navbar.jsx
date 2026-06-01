import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Shield, Bell, Terminal, Menu, X, Cpu } from 'lucide-react';

export default function Navbar() {
  const { activeTab, setActiveTab, sirenActive, isSimulatorOpen, setIsSimulatorOpen, userProfile, logout } = useSystem();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'user-dashboard', label: 'User Dashboard' },
    { id: 'admin-dashboard', label: 'Admin Dashboard' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-park-navy text-white shadow-md shadow-park-navy/10 relative overflow-hidden group">
              <Shield className="h-5.5 w-5.5 transition-transform duration-300 group-hover:scale-110" />
              {sirenActive && (
                <div className="absolute inset-0 bg-park-danger/20 animate-ping rounded-full" />
              )}
            </div>
            <div>
              <span className="font-sans text-xl font-bold tracking-tight text-park-navy">
                Park<span className="text-park-green">Sentinel</span>
              </span>
              <span className="block text-[9px] font-medium uppercase tracking-widest text-slate-400">IoT Security Node</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative py-2 font-medium text-sm transition-colors duration-200 hover:text-park-navy ${
                  activeTab === item.id ? 'text-park-navy font-semibold' : 'text-slate-500'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-park-green animate-fade-in" />
                )}
              </button>
            ))}
          </div>

          {/* Controls / Badges */}
          <div className="hidden md:flex items-center gap-3">
            {/* Simulator Toggle Button */}
            <button
              onClick={() => setIsSimulatorOpen(!isSimulatorOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                isSimulatorOpen 
                  ? 'bg-park-mint border-park-green/30 text-park-green' 
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              {isSimulatorOpen ? 'Simulator Active' : 'Show Simulator'}
            </button>

            {/* AI Siren Beacon */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              sirenActive 
                ? 'bg-red-50 border-red-200 text-park-danger animate-pulse' 
                : 'bg-emerald-50 border-emerald-100 text-park-green'
            }`}>
              <span className={`h-2 w-2 rounded-full ${sirenActive ? 'bg-park-danger' : 'bg-park-green'}`} />
              {sirenActive ? 'THEFT BREACH ALERT' : 'AI Protection Live'}
            </div>

            {/* Profile Avatar */}
            {userProfile ? (
              <div className="flex items-center gap-2 border-l border-slate-100 pl-3">
                <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-park-navy border border-slate-200">
                  {userProfile.name[0]}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{userProfile.name}</span>
                  <button onClick={logout} className="text-[10px] text-slate-400 hover:text-park-danger text-left font-semibold cursor-pointer">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setActiveTab('home')}
                className="bg-park-navy text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors ml-3"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsSimulatorOpen(!isSimulatorOpen)}
              className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg"
            >
              <Cpu className="h-5 w-5" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-100 bg-white px-4 pt-2 pb-4 space-y-2 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id 
                  ? 'bg-slate-50 text-park-navy font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            {userProfile ? (
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-park-navy">
                  {userProfile.name[0]}
                </div>
                <div>
                  <span className="block text-sm font-bold text-slate-700">{userProfile.name}</span>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="text-xs text-park-danger font-semibold">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => { setActiveTab('home'); setMobileOpen(false); }}
                className="w-full text-center bg-park-navy text-white text-sm font-bold py-2 rounded-lg"
              >
                Sign In
              </button>
            )}
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
              sirenActive ? 'bg-red-50 text-park-danger' : 'bg-emerald-50 text-park-green'
            }`}>
              <span className={`h-1.5 w-1.5 rounded-full ${sirenActive ? 'bg-park-danger' : 'bg-park-green'}`} />
              {sirenActive ? 'BREACH ALERT' : 'System Secure'}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
