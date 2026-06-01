import React, { useEffect, useRef } from 'react';
import { useSystem } from '../context/SystemContext';
import SimulatorBoard from '../components/Dashboard/SimulatorBoard';
import AuthGateway from '../components/Auth/AuthGateway';
import { Chart, registerables } from 'chart.js';
import { ShieldAlert, BarChart3, Lock, Unlock, Users, Shield, BatteryCharging, Radio, Eye } from 'lucide-react';

Chart.register(...registerables);

export default function AdminDashboard() {
  const {
    stands,
    alerts,
    toggleRemoteLock,
    isSimulatorOpen,
    sirenActive,
    userProfile
  } = useSystem();

  if (!userProfile || userProfile.role !== 'admin') {
    return <AuthGateway requiredRole="admin" />;
  }

  const barChartRef = useRef(null);
  const pieChartRef = useRef(null);
  const barInstance = useRef(null);
  const pieInstance = useRef(null);

  // Stats Calculations
  const totalBikes = stands.filter(s => s.occupied).length;
  const activeLocks = stands.filter(s => s.locked).length;
  const activeAlerts = stands.filter(s => s.status !== 'Secured' && s.status !== 'Available').length;
  const avgBattery = (stands.reduce((acc, curr) => acc + curr.batteryPercentage, 0) / stands.length).toFixed(0);

  // Calculate Threat values for AI prediction panel
  const highRiskStand = stands.reduce((max, s) => s.threatScore > max.threatScore ? s : max, stands[0]);

  // Load Charts
  useEffect(() => {
    // 1. Bar Chart: Parking Usage
    if (barChartRef.current) {
      if (barInstance.current) barInstance.current.destroy();
      barInstance.current = new Chart(barChartRef.current, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Active Racks Occupied',
            data: [45, 72, 55, 88, 105, 60, 35],
            backgroundColor: '#10B981',
            borderRadius: 6,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: '#F1F5F9' }, ticks: { color: '#94A3B8' } },
            x: { grid: { display: false }, ticks: { color: '#94A3B8' } }
          }
        }
      });
    }

    // 2. Pie Chart: Alert share
    if (pieChartRef.current) {
      if (pieInstance.current) pieInstance.current.destroy();
      
      const safeCount = stands.filter(s => s.status === 'Secured' || s.status === 'Available').length;
      const alertCount = stands.filter(s => s.status === 'Alert Triggered').length;
      const breachCount = stands.filter(s => s.status === 'Unauthorized Access').length;

      pieInstance.current = new Chart(pieChartRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Safe Parking', 'Alert Triggered', 'Unauthorized Access'],
          datasets: [{
            data: [safeCount, alertCount, breachCount],
            backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
            borderWidth: 0,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } }
          },
          cutout: '65%'
        }
      });
    }

    return () => {
      if (barInstance.current) barInstance.current.destroy();
      if (pieInstance.current) pieInstance.current.destroy();
    };
  }, [stands]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-park-navy tracking-tight">Admin Operations Center</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Real-time surveillance feeds, hardware controllers, and AI predictive diagnostics.</p>
        </div>
        
        {sirenActive && (
          <div className="flex items-center gap-2 bg-red-100 border border-red-200 text-park-danger px-4 py-2 rounded-2xl animate-pulse">
            <ShieldAlert className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Breach Alert System Triggered</span>
          </div>
        )}
      </div>

      {/* Analytics row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-park-mint flex items-center justify-center text-park-green shrink-0"><BarChart3 className="h-5 w-5" /></div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase">Total Occupancy</span>
            <span className="text-xl font-bold text-park-navy">{totalBikes} / {stands.length} Bikes</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 shrink-0"><Lock className="h-5 w-5" /></div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase">Active Servo Locks</span>
            <span className="text-xl font-bold text-park-navy">{activeLocks} engaged</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${activeAlerts > 0 ? 'bg-red-50 text-park-danger' : 'bg-slate-50 text-slate-400'}`}><ShieldAlert className="h-5 w-5" /></div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase">Active Anomalies</span>
            <span className={`text-xl font-bold ${activeAlerts > 0 ? 'text-park-danger' : 'text-park-navy'}`}>{activeAlerts} flagged</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-sky-50 text-park-accent shrink-0 flex items-center justify-center"><BatteryCharging className="h-5 w-5" /></div>
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase">Avg Battery Node</span>
            <span className="text-xl font-bold text-park-navy">{avgBattery}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Charts & Manager */}
        <div className={`space-y-8 ${isSimulatorOpen ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          
          {/* Slot Grid Manager */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-park-navy mb-4">Active Stands Grid</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {stands.map((st) => (
                <div
                  key={st.id}
                  className={`border rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between min-h-[170px] ${
                    st.status === 'Unauthorized Access'
                      ? 'border-red-300 bg-red-50/50 shadow-[0_0_12px_rgba(239,68,68,0.15)] animate-pulse'
                      : st.status === 'Alert Triggered'
                      ? 'border-amber-300 bg-amber-50/40 shadow-sm'
                      : 'border-slate-100 bg-slate-50/40 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-bold text-slate-400">Rack Slot</span>
                      <h4 className="text-base font-bold text-park-navy">{st.slotNumber}</h4>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      st.status === 'Available'
                        ? 'bg-slate-100 text-slate-600'
                        : st.status === 'Secured'
                        ? 'bg-emerald-100 text-park-green'
                        : st.status === 'Alert Triggered'
                        ? 'bg-amber-100 text-park-warning'
                        : 'bg-red-100 text-park-danger'
                    }`}>
                      {st.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-500 font-semibold my-3">
                    <div className="flex justify-between">
                      <span>Occupied by</span>
                      <span className="font-bold text-park-navy">{st.owner || 'Vacant'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Vibration Anomaly</span>
                      <span className="font-bold text-park-navy">{st.vibrationLevel}G</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Battery Charge</span>
                      <span className="font-bold text-park-navy">{st.batteryPercentage}%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                    <button
                      onClick={() => toggleRemoteLock(st.id)}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border flex items-center gap-1 ${
                        st.locked
                          ? 'bg-park-navy text-white hover:bg-slate-800'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {st.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3.5 w-3.5" />}
                      {st.locked ? 'Lock Active' : 'Unlock Stand'}
                    </button>
                    {st.occupied && (
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">RFID Active</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm">
              <h3 className="text-sm font-bold text-park-navy mb-4">Parking Occupancy Cycles (Weekly)</h3>
              <div className="h-56 relative">
                <canvas ref={barChartRef} />
              </div>
            </div>

            <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm">
              <h3 className="text-sm font-bold text-park-navy mb-4">System Security Breakdown</h3>
              <div className="h-56 relative">
                <canvas ref={pieChartRef} />
              </div>
            </div>
          </div>

          {/* Alert Logs */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-park-navy">System Logs</h3>
              <span className="text-xs text-slate-400 font-semibold uppercase">Event Console</span>
            </div>

            <div className="bg-slate-900 rounded-2xl p-4 font-mono text-xs text-slate-300 max-h-56 overflow-y-auto space-y-2.5 scrollbar-thin">
              {alerts.map((log) => (
                <div key={log.id} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-slate-500 font-bold">[{log.time}]</span>
                  <span className={`font-bold uppercase tracking-wide text-[10px] ${
                    log.severity === 'HIGH' ? 'text-park-danger' : log.severity === 'MEDIUM' ? 'text-park-warning' : 'text-[#a3e635]'
                  }`}>
                    [{log.alertType}]
                  </span>
                  <span>{log.description}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: AI Analytics & Simulator */}
        <div className={`space-y-8 ${isSimulatorOpen ? 'lg:col-span-4' : 'hidden'}`}>
          
          {/* AI Theft Threat Panel */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Prediction Engine</span>
                <h3 className="text-lg font-bold text-park-navy mt-1">Threat Assessment</h3>
              </div>
              <Shield className="h-5 w-5 text-park-green" />
            </div>

            <div className="space-y-4">
              {/* Risk Score Gauge */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-400 mb-1">Max Anomaly Score</span>
                <div className="text-4xl font-black text-park-navy font-mono">
                  {((highRiskStand?.threatScore || 0) * 100).toFixed(0)}%
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full mt-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      (highRiskStand?.threatScore || 0) > 0.7
                        ? 'bg-park-danger'
                        : (highRiskStand?.threatScore || 0) > 0.4
                        ? 'bg-park-warning'
                        : 'bg-park-green'
                    }`}
                    style={{ width: `${((highRiskStand?.threatScore || 0) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">
                  Status: {highRiskStand?.status || 'Secure'}
                </span>
              </div>

              {/* Predictive analytics outputs */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between border-b border-slate-50 pb-2.5 font-semibold">
                  <span className="text-slate-400">Peak Occupancy Hour</span>
                  <span className="text-park-navy font-bold">5:30 PM (Est.)</span>
                </div>
                <div className="flex justify-between border-b border-slate-50 pb-2.5 font-semibold">
                  <span className="text-slate-400">Predicted Free Time</span>
                  <span className="text-park-green font-bold">12 mins avg</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-400">Vibration Sensitivity</span>
                  <span className="text-park-navy font-bold">2.4m/s² filter</span>
                </div>
              </div>
            </div>
          </div>

          {/* Physical simulator embed */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm">
            <h3 className="text-lg font-bold text-park-navy mb-2">Hardware simulator</h3>
            <p className="text-xs text-slate-400 font-medium mb-4 leading-relaxed">
              Trigger sensors on Slot A-01 using this board to simulate alert logs, Chart.js changes, and lock actions.
            </p>
            <SimulatorBoard />
          </div>

        </div>

      </div>
    </div>
  );
}
