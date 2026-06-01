import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { RefreshCw, Play, AlertOctagon, HelpCircle } from 'lucide-react';

export default function SimulatorBoard() {
  const {
    stands,
    sirenActive,
    failedAuths,
    simulateVibration,
    simulateFailedUnlock,
    scanQRCode,
    resetStand,
    addLog
  } = useSystem();

  // We simulate actions on stand A-01 (Anand's bike)
  const targetStandId = '1';
  const stand = stands.find(s => s.id === targetStandId);
  const [vibrationSlider, setVibrationSlider] = useState(0.1);

  const handleVibrateClick = (val) => {
    setVibrationSlider(val);
    simulateVibration(targetStandId, val);
  };

  const handleRfidSwipe = (authorized) => {
    if (authorized) {
      scanQRCode(targetStandId);
    } else {
      simulateFailedUnlock(targetStandId);
    }
  };

  return (
    <div className="rounded-3xl bg-[#143d2c] border-4 border-[#0c2b1e] p-5 shadow-2xl relative text-white select-none overflow-hidden max-w-sm w-full mx-auto">
      
      {/* PCB circuit trace decorations */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 20 H300 V150 H150 V300" stroke="#a3e635" strokeWidth="2.5" fill="none" />
          <path d="M40 80 H280 V220" stroke="#a3e635" strokeWidth="1.5" fill="none" />
          <path d="M100 300 V20 H200 V100" stroke="#a3e635" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* Board Headers */}
      <div className="flex justify-between items-start border-b border-[#1b533c] pb-3 mb-4 z-10 relative">
        <div>
          <span className="block text-[8px] font-bold tracking-widest text-[#a3e635] uppercase">IoT Development Kit</span>
          <h3 className="font-mono text-sm font-bold tracking-wider">ESP32-PARK-NODE v1.0</h3>
        </div>
        <button
          onClick={() => resetStand(targetStandId)}
          title="Reset board state"
          className="p-1 rounded bg-[#0c2b1e] hover:bg-[#1a5038] text-slate-300 hover:text-white transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main ESP32 Core Processor Representation */}
      <div className="grid grid-cols-12 gap-3 mb-4 z-10 relative">
        <div className="col-span-5 bg-[#202020] rounded-lg border border-[#303030] p-2.5 flex flex-col justify-between items-center shadow-inner relative">
          {/* Metal shield texture */}
          <div className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#10b981]" title="Wi-Fi Active" />
          <span className="font-mono text-[9px] font-bold text-slate-400">ESP32-WROOM</span>
          <div className="w-6 h-6 border border-slate-600 rounded bg-[#101010] flex items-center justify-center text-[7px] text-slate-500 font-mono mt-2">
            CPU
          </div>
          <span className="font-mono text-[7px] text-slate-500 mt-2">2.4GHz Wi-Fi</span>
        </div>

        {/* Diagnostic Status LEDs */}
        <div className="col-span-7 bg-[#1c4d38] rounded-xl border border-[#236046] p-3 flex flex-col justify-between text-xs font-mono shadow-inner space-y-2">
          <span className="text-[9px] text-[#a3e635] font-bold uppercase tracking-wider">GPIO Status</span>
          
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-300">LED_GREEN (Ready)</span>
            <div className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
              stand?.locked ? 'bg-slate-700/60 shadow-none' : 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
            }`} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-300">LED_RED (Locked)</span>
            <div className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
              stand?.locked ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-slate-700/60 shadow-none'
            }`} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-300">BUZZER (Siren)</span>
            <div className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
              sirenActive ? 'bg-amber-400 animate-ping shadow-[0_0_8px_#fbbf24]' : 'bg-slate-700/60'
            }`} />
          </div>
        </div>
      </div>

      {/* Module 1: RFID Card Scanner Simulator */}
      <div className="bg-[#1c4d38] rounded-2xl border border-[#236046] p-3 mb-3 z-10 relative">
        <span className="block font-mono text-[8px] font-bold text-[#a3e635] uppercase tracking-wider mb-2">RFID RC522 Reader</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleRfidSwipe(true)}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 border border-emerald-500 py-1.5 rounded-lg text-[10px] font-bold font-mono transition-all uppercase shadow-md"
          >
            Authorized Tag
          </button>
          <button
            onClick={() => handleRfidSwipe(false)}
            className="flex-1 bg-red-700 hover:bg-red-600 active:bg-red-800 border border-red-500 py-1.5 rounded-lg text-[10px] font-bold font-mono transition-all uppercase shadow-md"
          >
            Unauthorized Tag
          </button>
        </div>
        <div className="mt-2 text-center text-[9px] text-[#a3e635]/80 font-mono">
          Failed Card Attempts: <span className="font-bold text-white">{failedAuths}</span>
        </div>
      </div>

      {/* Module 2: Vibration Sensor Anomaly Slider */}
      <div className="bg-[#1c4d38] rounded-2xl border border-[#236046] p-3 mb-3 z-10 relative">
        <div className="flex justify-between items-center mb-1.5">
          <span className="block font-mono text-[8px] font-bold text-[#a3e635] uppercase tracking-wider">SW-420 Vibration sensor</span>
          <span className="text-[10px] font-mono text-white font-bold">{vibrationSlider}G</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="10.0"
          step="0.5"
          value={vibrationSlider}
          onChange={(e) => handleVibrateClick(parseFloat(e.target.value))}
          className="w-full h-1 bg-[#0c2b1e] rounded-lg appearance-none cursor-pointer accent-emerald-400"
        />
        <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1.5">
          <button onClick={() => handleVibrateClick(0.1)} className="hover:text-white">Normal</button>
          <button onClick={() => handleVibrateClick(4.5)} className="hover:text-white text-park-warning">Bump</button>
          <button onClick={() => handleVibrateClick(9.0)} className="hover:text-white text-park-danger font-bold">Cut / Theft</button>
        </div>
      </div>

      {/* Module 3: IR Sensor (Presence detection) & Servo lock dial */}
      <div className="grid grid-cols-2 gap-3 z-10 relative">
        
        {/* IR Sensor presence */}
        <div className="bg-[#1c4d38] rounded-2xl border border-[#236046] p-3 flex flex-col justify-between">
          <span className="block font-mono text-[8px] font-bold text-[#a3e635] uppercase tracking-wider mb-2">IR Beam Sensor</span>
          <button
            onClick={() => scanQRCode(targetStandId)}
            className={`w-full py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all ${
              stand?.occupied
                ? 'bg-slate-700 text-slate-300'
                : 'bg-park-green text-white shadow-md'
            }`}
          >
            {stand?.occupied ? 'Remove Bike' : 'Park Bike'}
          </button>
        </div>

        {/* Servo motor */}
        <div className="bg-[#1c4d38] rounded-2xl border border-[#236046] p-3 flex flex-col justify-between items-center text-center">
          <span className="block font-mono text-[8px] font-bold text-[#a3e635] uppercase tracking-wider w-full text-left">SG90 Servo</span>
          <div className="relative w-10 h-10 mt-1">
            {/* Servo dial rotating */}
            <div
              className="absolute inset-0 rounded-full border-2 border-slate-600 flex items-center justify-center transition-transform duration-500"
              style={{ transform: `rotate(${stand?.locked ? '90deg' : '0deg'})` }}
            >
              <div className="h-6 w-1 bg-white rounded-full -translate-y-2" />
            </div>
          </div>
          <span className="text-[9px] font-mono text-slate-300 mt-1">
            {stand?.locked ? '90° Locked' : '0° Unlocked'}
          </span>
        </div>

      </div>

      {/* Floating Instructions Helper */}
      <div className="mt-3.5 pt-2.5 border-t border-[#1b533c] flex items-center gap-1.5 text-[9px] text-[#a3e635] font-mono justify-center">
        <HelpCircle className="h-3 w-3 shrink-0" />
        <span>Interact with sensors to test AI engine dashboards!</span>
      </div>

    </div>
  );
}
