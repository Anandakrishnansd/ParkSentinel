import React, { useState } from 'react';
import { Cpu, Server, Database, Brain, Monitor } from 'lucide-react';

export default function Architecture() {
  const [activeNode, setActiveNode] = useState(0);

  const nodes = [
    {
      icon: <Cpu className="h-6 w-6" />,
      name: 'ESP32 Node',
      role: 'IoT Edge Hardware',
      tech: 'Arduino C / MicroPython',
      details: 'Connects the RFID RC522 card reader, servo locker, buzzer alarms, and vibration sensor. Publishes real-time telemetry and registers locks.'
    },
    {
      icon: <Server className="h-6 w-6" />,
      name: 'Spring Boot REST',
      role: 'Backend APIs & Core Logic',
      tech: 'Java 17 / Maven',
      details: 'Maintains user registries, processes checkins/checkouts, verifies QR tokens, and routes sensor streams to databases and AI modules.'
    },
    {
      icon: <Database className="h-6 w-6" />,
      name: 'MongoDB Collection',
      role: 'Persistent Data Store',
      tech: 'NoSQL Schemas',
      details: 'Stores documents representing authorized user cards, parking reservation history, and historical security threat logs.'
    },
    {
      icon: <Brain className="h-6 w-6" />,
      name: 'Flask AI Engine',
      role: 'Threat Analytics & Models',
      tech: 'Python / Flask',
      details: 'Runs vibration telemetry through machine learning anomaly predictors to calculate a real-time Theft Threat Score.'
    },
    {
      icon: <Monitor className="h-6 w-6" />,
      name: 'React Frontend',
      role: 'Client Panel & Dashboards',
      tech: 'React / Tailwind CSS',
      details: 'Renders the live slot map, manages remote lock toggles, registers user bookings, and streams real-time threat siren alerts.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-park-green">Architecture</h2>
          <p className="mt-2 text-3xl font-extrabold text-park-navy sm:text-4xl">
            System Data Flow & Stack
          </p>
          <p className="mt-4 text-base text-slate-500">
            Click on each step below to inspect how hardware, server-side APIs, database structures, and AI models interact.
          </p>
        </div>

        {/* Nodes Stepper */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-2 mb-12 relative">
          
          {/* Connecting glowing line */}
          <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-slate-100 hidden lg:block -z-10" />

          {nodes.map((node, idx) => (
            <button
              key={idx}
              onClick={() => setActiveNode(idx)}
              className={`flex flex-col items-center p-4 rounded-2xl border transition-all duration-300 w-full lg:w-48 text-center cursor-pointer ${
                activeNode === idx
                  ? 'border-park-green bg-park-mint/30 shadow-md scale-105'
                  : 'border-slate-100 bg-white hover:border-slate-200 shadow-sm'
              }`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                activeNode === idx ? 'bg-park-green text-white' : 'bg-slate-50 text-slate-500'
              }`}>
                {node.icon}
              </div>
              <h4 className="text-sm font-bold text-park-navy">{node.name}</h4>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase mt-1">{node.role}</span>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="bg-slate-50 rounded-3xl border border-slate-100 p-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-slate-200/60 pb-4">
            <div>
              <h3 className="text-xl font-bold text-park-navy">{nodes[activeNode].name}</h3>
              <span className="text-xs text-slate-400 font-semibold">{nodes[activeNode].role}</span>
            </div>
            <span className="inline-flex rounded-lg bg-park-navy text-white text-xs font-bold px-3 py-1.5 self-start sm:self-auto">
              {nodes[activeNode].tech}
            </span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            {nodes[activeNode].details}
          </p>
        </div>

      </div>
    </section>
  );
}
