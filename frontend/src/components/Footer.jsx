import React from 'react';
import { Shield, Mail, User } from 'lucide-react';
import { useSystem } from '../context/SystemContext';

export default function Footer() {
  const { setActiveTab } = useSystem();
  
  return (
    <footer className="bg-park-navy text-white py-12 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-800">
          
          {/* Column 1: Intro */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-park-navy shadow-sm">
                <Shield className="h-5 w-5" />
              </div>
              <span className="font-sans text-lg font-bold tracking-tight text-white">
                Park<span className="text-park-green">Sentinel</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium max-w-sm leading-relaxed">
              An intelligent IoT-Based Bike Parking Security System built to secure urban commuting racks using ESP32 edge controllers and cloud AI theft-detection models.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-semibold">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setActiveTab('features')} className="hover:text-white transition-colors">System Features</button></li>
              <li><button onClick={() => setActiveTab('user-dashboard')} className="hover:text-white transition-colors">User Dashboard</button></li>
              <li><button onClick={() => setActiveTab('admin-dashboard')} className="hover:text-white transition-colors">Admin Dashboard</button></li>
            </ul>
          </div>

          {/* Column 3: Stack Details */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Tech Stack</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-semibold">
              <li>React.js & Tailwind CSS</li>
              <li>Spring Boot (Java 17)</li>
              <li>MongoDB Database</li>
              <li>Flask AI Anomaly Engine</li>
              <li>ESP32 Arduino Firmware</li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <span>&copy; {new Date().getFullYear()} ParkSentinel. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <span>GitHub</span>
            </a>
            <span className="flex items-center gap-1 text-slate-400">
              <User className="h-4 w-4 text-park-green" />
              <span>Developer: Ananda</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
