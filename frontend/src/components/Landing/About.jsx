import React from 'react';
import { Ban, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about-section" className="py-16 sm:py-24 bg-white border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-park-green">Securing the Future</h2>
          <p className="mt-2 text-3xl font-extrabold text-park-navy sm:text-4xl">
            Why traditional locks are failing us
          </p>
          <p className="mt-4 text-base text-slate-500">
            Every year, millions of bikes are stolen because of outdated security hardware. ParkSentinel reinvents security through connectivity.
          </p>
        </div>

        {/* Comparison Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Column 1: The Problem */}
          <div className="bg-slate-50 rounded-3xl border border-slate-100 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-park-danger mb-6">
                <Ban className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-park-navy mb-4">The Flaws of Yesterday</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                Standard padlock, chain, and cable locks are highly vulnerable to angle grinders, bolt cutters, and lock-picking. Once parked, a bike is isolated. If a theft occurs, the owner has no way of knowing until they return.
              </p>
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <AlertTriangle className="h-5 w-5 text-park-danger shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-700">Zero Theft Warnings</h4>
                  <p className="text-xs text-slate-400 font-medium">No alerts or telemetry are transmitted when a lock is tampered with.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <AlertTriangle className="h-5 w-5 text-park-danger shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-700">Reactive Evidence Only</h4>
                  <p className="text-xs text-slate-400 font-medium">Standard CCTV only helps *after* the bike is already gone.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 2: The Solution */}
          <div className="bg-park-mint/30 rounded-3xl border border-park-green/10 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-park-green mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-park-navy mb-4">The Intelligent Shield</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                ParkSentinel integrates hard-mounted steel physical slots with IoT sensor nodes. Real-time vibration sensors feed raw accelerometer data into our AI analytics model, alerting security and locking down the bike rack instantly.
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <Zap className="h-5 w-5 text-park-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-700">Proactive AI Threat Modeling</h4>
                  <p className="text-xs text-slate-400 font-medium">System warns of suspicious movement prior to lock breach.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Zap className="h-5 w-5 text-park-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-700">QR & RFID Authentication</h4>
                  <p className="text-xs text-slate-400 font-medium">Instant lock and unlock, backed by local servo motors and indicators.</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
