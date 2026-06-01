import React from 'react';
import { Lock, Cpu, QrCode, AlertOctagon, BarChart3, LineChart } from 'lucide-react';

export default function Features() {
  const list = [
    { icon: <Lock className="text-park-green h-6 w-6" />, title: 'Smart Lock Control', desc: 'Secure heavy-duty physical locking arms operated by micro-servo motors with fail-secure mechanisms.' },
    { icon: <Cpu className="text-park-accent h-6 w-6" />, title: 'AI Theft Prediction', desc: 'Runs local vibration anomalies and repeated authorization failure vectors through dynamic ML heuristic models.' },
    { icon: <QrCode className="text-purple-500 h-6 w-6" />, title: 'QR Authentication', desc: 'Integrates secure JWT tokens inside QR codes for instant checkin/checkout via mobile device scan.' },
    { icon: <AlertOctagon className="text-park-danger h-6 w-6" />, title: 'Real-Time Alerts', desc: 'Local buzzer alarm triggers simultaneously with live push notifications, database logs, and email sirens.' },
    { icon: <BarChart3 className="text-indigo-500 h-6 w-6" />, title: 'Live Stand Telemetry', desc: 'Monitors lock battery, signal strength, IR object occupancy, and physical rack security logs.' },
    { icon: <LineChart className="text-amber-500 h-6 w-6" />, title: 'Parking Usage Analytics', desc: 'Predicts peak occupancy schedules and maps free slots dynamically for efficient slot discovery.' },
  ];

  return (
    <section id="features-section" className="py-16 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-park-green">Features</h2>
          <p className="mt-2 text-3xl font-extrabold text-park-navy sm:text-4xl">
            End-To-End Security Features
          </p>
          <p className="mt-4 text-base text-slate-500">
            A comprehensive security architecture bridging physical hardware sensors with responsive web technologies.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 mb-5 group-hover:bg-slate-100 transition-colors duration-200">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-park-navy mb-2 group-hover:text-park-green transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
