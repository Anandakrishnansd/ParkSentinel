import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { Shield, QrCode, Bell, Cpu, ArrowRight, Activity } from 'lucide-react';

export default function Hero() {
  const { setActiveTab, stands, sirenActive } = useSystem();
  
  const activeBikes = stands.filter(s => s.occupied).length;
  const availableSlots = stands.filter(s => !s.occupied).length;

  const heroFeatures = [
    { icon: <Shield className="text-park-green h-5 w-5" />, title: 'AI Theft Detection', desc: 'Identifies suspicious shaking and unauthorized movement patterns.' },
    { icon: <QrCode className="text-park-accent h-5 w-5" />, title: 'QR Authentication', desc: 'Secure, passwordless check-in and checkout in under 2 seconds.' },
    { icon: <Bell className="text-park-warning h-5 w-5" />, title: 'Real-Time Alerts', desc: 'Instant warning sirens, dashboard notifications, and SMS triggers.' },
    { icon: <Cpu className="text-park-slate h-5 w-5" />, title: 'IoT Monitoring', desc: 'Continuous telemetry logging via ESP32, servo locks, and IR sensors.' },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-10 pb-20 lg:pt-16 lg:pb-28">
      
      {/* Background glowing decorations */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-park-mint/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-sky-50 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-park-mint px-3 py-1 text-xs font-semibold text-park-green border border-park-green/10 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-park-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-park-green"></span>
              </span>
              Next-Gen IoT-Based Security
            </div>
            
            <h1 className="font-sans text-4xl font-extrabold tracking-tight text-park-navy sm:text-5xl md:text-6xl">
              Secure Your Bike
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-park-green to-park-accent mt-1">
                Intelligently
              </span>
            </h1>
            
            <p className="mt-4 text-base text-slate-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl leading-relaxed">
              ParkSentinel connects ESP32-powered physical locks with a cloud-hosted AI theft prevention engine. Monitor your ride, get instant alerts, and check in securely using QR codes.
            </p>

            {/* Quick Live Telemetry Counter */}
            <div className="mt-6 flex justify-center lg:justify-start gap-6 border-y border-slate-100 py-3.5 my-6">
              <div>
                <span className="block text-2xl font-bold text-park-navy">{activeBikes}</span>
                <span className="text-xs text-slate-400 font-medium">Bikes Secured</span>
              </div>
              <div className="border-r border-slate-100" />
              <div>
                <span className="block text-2xl font-bold text-park-green">{availableSlots}</span>
                <span className="text-xs text-slate-400 font-medium">Slots Available</span>
              </div>
              <div className="border-r border-slate-100" />
              <div>
                <span className="block text-2xl font-bold text-park-navy">100%</span>
                <span className="text-xs text-slate-400 font-medium">AI Precision</span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => setActiveTab('user-dashboard')}
                className="flex items-center justify-center gap-2 rounded-xl bg-park-navy px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-park-navy/10 hover:bg-slate-800 transition-all duration-200"
              >
                Launch Live Simulator
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('about-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-6 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-200"
              >
                Learn How It Works
              </button>
            </div>
          </div>

          {/* Right SVG Animation Column */}
          <div className="mt-12 sm:mt-16 lg:mt-0 lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[460px] h-[360px] bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 p-6 flex flex-col justify-between overflow-hidden">
              
              {/* Overlay threat flasher */}
              {sirenActive && (
                <div className="absolute inset-0 bg-park-danger/5 animate-siren pointer-events-none z-10" />
              )}

              {/* Graphic Header */}
              <div className="flex justify-between items-center z-10">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-park-green animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Node-01 Live Feed</span>
                </div>
                <div className={`h-2.5 w-2.5 rounded-full ${sirenActive ? 'bg-park-danger animate-ping' : 'bg-park-green animate-pulse'}`} />
              </div>

              {/* SVG Bike and Rack Representation */}
              <div className="flex-1 flex items-center justify-center relative py-6 z-10">
                
                {/* AI Camera Scanning Rays */}
                <div className="absolute inset-0 flex flex-col items-center justify-start pointer-events-none">
                  <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-park-green/40 to-transparent animate-scan" />
                  <div className="h-[120px] w-[180px] bg-gradient-to-b from-park-green/10 to-transparent clip-path-pyramid opacity-50" />
                </div>

                <svg className="w-56 h-40" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Parking Rack Bar */}
                  <rect x="140" y="30" width="12" height="110" rx="6" fill="#64748B" />
                  <rect x="20" y="130" width="160" height="10" rx="3" fill="#E2E8F0" />
                  
                  {/* Smart Lock Ring */}
                  <circle cx="120" cy="85" r="22" stroke={sirenActive ? '#EF4444' : '#10B981'} strokeWidth="5" strokeDasharray="3 3" className="animate-spin" style={{ animationDuration: '10s' }} />
                  <circle cx="120" cy="85" r="14" fill={sirenActive ? '#FEE2E2' : '#ECFDF5'} />
                  
                  {/* Lock Indicator Padlock */}
                  <g transform="translate(112, 77)">
                    <rect x="2" y="6" width="12" height="9" rx="2" fill={sirenActive ? '#EF4444' : '#10B981'} />
                    <path d="M4 6V4.5C4 2.5 5.5 1 8 1C10.5 1 12 2.5 12 4.5V6" stroke={sirenActive ? '#EF4444' : '#10B981'} strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </g>

                  {/* Bike Outline SVG (Represented sleekly) */}
                  <g transform="translate(10, 35)" className={sirenActive ? 'animate-bounce' : ''} style={{ animationDuration: '0.4s' }}>
                    {/* Rear Wheel */}
                    <circle cx="30" cy="70" r="22" stroke="#475569" strokeWidth="3" />
                    <circle cx="30" cy="70" r="6" fill="#94A3B8" />
                    {/* Front Wheel */}
                    <circle cx="120" cy="70" r="22" stroke="#475569" strokeWidth="3" />
                    <circle cx="120" cy="70" r="6" fill="#94A3B8" />
                    {/* Frame Lines */}
                    <line x1="30" y1="70" x2="60" y2="40" stroke="#0F172A" strokeWidth="4.5" />
                    <line x1="60" y1="40" x2="105" y2="40" stroke="#0F172A" strokeWidth="4.5" />
                    <line x1="30" y1="70" x2="80" y2="70" stroke="#0F172A" strokeWidth="4.5" />
                    <line x1="80" y1="70" x2="105" y2="40" stroke="#0F172A" strokeWidth="4.5" />
                    <line x1="60" y1="40" x2="80" y2="80" stroke="#0F172A" strokeWidth="3.5" />
                    {/* Handlebar & Seat */}
                    <line x1="105" y1="40" x2="112" y2="20" stroke="#0F172A" strokeWidth="4.5" />
                    <line x1="105" y1="20" x2="120" y2="20" stroke="#0F172A" strokeWidth="4" />
                    <line x1="55" y1="30" x2="68" y2="30" stroke="#64748B" strokeWidth="5.5" />
                  </g>
                </svg>
              </div>

              {/* Status Alert Footer */}
              <div className="border-t border-slate-100 pt-3 flex justify-between items-center z-10">
                <span className="text-[11px] font-semibold text-slate-400">AI Threat Score</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  sirenActive ? 'bg-red-100 text-park-danger' : 'bg-emerald-100 text-park-green'
                }`}>
                  {sirenActive ? '94%' : '2% (Secure)'}
                </span>
              </div>
              
            </div>
          </div>
          
        </div>

        {/* Hero Features Bento Grid */}
        <div className="mt-16 sm:mt-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {heroFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 mb-4 group-hover:bg-park-mint transition-colors duration-200">
                  {feat.icon}
                </div>
                <h3 className="text-base font-bold text-park-navy mb-1.5">{feat.title}</h3>
                <p className="text-xs text-slate-400 font-medium leading-normal">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
