import React from 'react';
import { QrCode, ShieldCheck, Lock, Activity, Bell } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <QrCode className="h-6 w-6 text-park-green" />,
      title: 'Scan QR Code',
      desc: 'Owner approaches the rack stand and scans the slot QR code via the ParkSentinel web app.'
    },
    {
      step: '02',
      icon: <ShieldCheck className="h-6 w-6 text-park-accent" />,
      title: 'Authentication Verified',
      desc: 'Spring Boot server validates the secure JWT token and confirms the registered user profile.'
    },
    {
      step: '03',
      icon: <Lock className="h-6 w-6 text-purple-500" />,
      title: 'Lock Operation',
      desc: 'The stand servo motor activates. Led turns Green for unlock, and Red upon automatic locking.'
    },
    {
      step: '04',
      icon: <Activity className="h-6 w-6 text-amber-500" />,
      title: 'AI Protection Shield',
      desc: 'Active vibration sensors and cameras push continuous telemetry to the Flask predictive model.'
    },
    {
      step: '05',
      icon: <Bell className="h-6 w-6 text-park-danger" />,
      title: 'Security Alert Trigger',
      desc: 'If anomalies are predicted, the rack sounds a siren while alert flags push to dashboard and owner SMS.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-park-green">Pipeline</h2>
          <p className="mt-2 text-3xl font-extrabold text-park-navy sm:text-4xl">
            How ParkSentinel Works
          </p>
          <p className="mt-4 text-base text-slate-500">
            From the moment you arrive at the smart parking stand to automatic AI security monitoring.
          </p>
        </div>

        {/* Vertical or Grid Stepper */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-start relative">
          {steps.map((item, idx) => (
            <div key={idx} className="relative bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col items-start min-h-[220px]">
              
              {/* Step number badge */}
              <span className="absolute top-4 right-4 text-3xl font-extrabold text-slate-100 font-mono">
                {item.step}
              </span>

              <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center mb-4">
                {item.icon}
              </div>

              <h4 className="text-base font-bold text-park-navy mb-2">{item.title}</h4>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
