import React from 'react';
import { useSystem } from '../context/SystemContext';
import SimulatorBoard from '../components/Dashboard/SimulatorBoard';
import AuthGateway from '../components/Auth/AuthGateway';
import { Lock, Unlock, QrCode, User, Bike, AlertCircle, History, MapPin, Radio, Shield } from 'lucide-react';

export default function UserDashboard() {
  const {
    stands,
    alerts,
    userProfile,
    scanQRCode,
    isSimulatorOpen
  } = useSystem();

  if (!userProfile) {
    return <AuthGateway requiredRole="user" />;
  }

  // Anand's bike is mapped to stand id '1' (A-01)
  const bikeStand = stands.find(s => s.id === '1');
  const userAlerts = alerts.filter(a => a.bikeId === 'B123' || a.description.includes('A-01'));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-park-navy tracking-tight">User Dashboard</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Manage your active bike lock, security status, and parking history.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-park-green animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Node-01 Synced</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Dashboard Panel */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${isSimulatorOpen ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          
          {/* Card 1: Bike Status */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between min-h-[220px]">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Lock Status</span>
                <h3 className="text-lg font-bold text-park-navy mt-1">My Registered Bike</h3>
              </div>
              <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                bikeStand?.locked ? 'bg-red-50 text-park-danger' : 'bg-emerald-50 text-park-green'
              }`}>
                {bikeStand?.locked ? <Lock className="h-4.5 w-4.5" /> : <Unlock className="h-4.5 w-4.5" />}
              </div>
            </div>

            {/* Lock Info */}
            <div className="my-4">
              <div className="flex items-center gap-3">
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center ${
                  bikeStand?.locked ? 'bg-red-50 text-park-danger' : 'bg-emerald-50 text-park-green'
                }`}>
                  {bikeStand?.locked ? (
                    <Shield className="h-9 w-9 animate-pulse-slow" />
                  ) : (
                    <Unlock className="h-9 w-9" />
                  )}
                </div>
                <div>
                  <span className="block text-2xl font-black text-park-navy tracking-tight">
                    {bikeStand?.locked ? 'LOCKED & SHIELDED' : 'UNLOCKED / ACTIVE'}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Stand {bikeStand?.slotNumber} &bull; Security Level: AI Dynamic Monitoring
                  </span>
                </div>
              </div>
            </div>

            {/* Manual Toggle Switch for Demo */}
            <div className="flex justify-between items-center border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-400 font-semibold">Remote Controller API</span>
              <button
                onClick={() => scanQRCode('1')}
                className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all ${
                  bikeStand?.locked
                    ? 'bg-park-navy text-white hover:bg-slate-800'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                }`}
              >
                {bikeStand?.locked ? 'Unlock via App' : 'Engage Lock'}
              </button>
            </div>
          </div>

          {/* Card 2: QR Generator */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col items-center justify-between min-h-[220px]">
            <div className="w-full flex justify-between items-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">QR Key Token</span>
                <h3 className="text-lg font-bold text-park-navy mt-1">Unlock Code</h3>
              </div>
              <QrCode className="h-5 w-5 text-slate-400" />
            </div>

            {/* QR Scanner Display with Scanner Line */}
            <div className="relative h-28 w-28 border-4 border-slate-100 rounded-2xl overflow-hidden my-4 p-2 bg-slate-50 flex items-center justify-center">
              {/* Scan indicator line */}
              <div className="absolute left-0 right-0 h-0.5 bg-park-green animate-scan top-0 z-10 shadow-[0_0_8px_#10B981]" />
              
              {/* SVG QR Code Mock */}
              <svg className="w-20 h-20 text-park-navy" viewBox="0 0 100 100" fill="currentColor">
                <rect x="0" y="0" width="25" height="25" />
                <rect x="5" y="5" width="15" height="15" fill="white" />
                <rect x="9" y="9" width="7" height="7" />
                
                <rect x="75" y="0" width="25" height="25" />
                <rect x="80" y="5" width="15" height="15" fill="white" />
                <rect x="84" y="9" width="7" height="7" />
                
                <rect x="0" y="75" width="25" height="25" />
                <rect x="5" y="80" width="15" height="15" fill="white" />
                <rect x="9" y="84" width="7" height="7" />

                {/* Random QR pixels */}
                <rect x="35" y="10" width="10" height="5" />
                <rect x="50" y="5" width="5" height="15" />
                <rect x="60" y="15" width="10" height="10" />
                
                <rect x="35" y="40" width="15" height="15" />
                <rect x="60" y="35" width="20" height="5" />
                <rect x="55" y="50" width="10" height="15" />
                
                <rect x="10" y="35" width="15" height="5" />
                <rect x="15" y="45" width="10" height="10" />
                
                <rect x="35" y="75" width="15" height="10" />
                <rect x="60" y="80" width="10" height="15" />
                <rect x="80" y="45" width="15" height="20" />
              </svg>
            </div>

            <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1">
              Token ID: {userProfile.qrCodeToken}
            </span>
          </div>

          {/* Card 3: User Profile */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Account Details</span>
                <h3 className="text-lg font-bold text-park-navy mt-1">Profile Summary</h3>
              </div>
              <User className="h-5 w-5 text-slate-400" />
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-400 font-semibold">User Name</span>
                <span className="font-bold text-park-navy">{userProfile.name}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-400 font-semibold">Registered Email</span>
                <span className="font-bold text-park-navy">{userProfile.email}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-400 font-semibold">Bike License</span>
                <div className="flex items-center gap-1">
                  <Bike className="h-4 w-4 text-park-green" />
                  <span className="font-bold text-park-navy">{userProfile.bikeNumber}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">RFID Card Tag</span>
                <span className="font-mono font-bold text-park-navy">{userProfile.rfid}</span>
              </div>
            </div>
          </div>

          {/* Card 4: Location Map/Details */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Real-Time Proximity</span>
                <h3 className="text-lg font-bold text-park-navy mt-1">Lock Location</h3>
              </div>
              <MapPin className="h-5 w-5 text-slate-400" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-slate-50 rounded-2xl p-3 border border-slate-100">
                <Radio className="h-5 w-5 text-park-green animate-pulse" />
                <div>
                  <span className="block text-xs font-bold text-slate-400">Stand Location</span>
                  <span className="text-sm font-bold text-park-navy">Node 01 - Main Gate Entrance</span>
                </div>
              </div>

              {/* Graphical slot visual locator */}
              <div className="grid grid-cols-6 gap-2 pt-2">
                {stands.map((st) => (
                  <div
                    key={st.id}
                    className={`h-9 rounded-xl border flex items-center justify-center text-xs font-bold transition-all ${
                      st.id === '1'
                        ? 'border-park-green bg-park-mint text-park-green shadow-[0_0_8px_rgba(16,185,129,0.2)] animate-pulse'
                        : st.occupied
                        ? 'border-slate-200 bg-slate-100 text-slate-400'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {st.slotNumber}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Panel 5: Alerts & Notifications Feed (Full width of dashboard) */}
          <div className="md:col-span-2 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-park-danger" />
                <h3 className="text-lg font-bold text-park-navy">Recent Security Incidents</h3>
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase">Updates live</span>
            </div>

            <div className="overflow-x-auto">
              {userAlerts.length === 0 ? (
                <div className="text-center py-8 text-sm text-slate-400 font-semibold">
                  No security incidents detected. System is running stable.
                </div>
              ) : (
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="text-slate-400 font-bold border-b border-slate-100 pb-2">
                      <th className="pb-2">ALERT TYPE</th>
                      <th className="pb-2">TIME</th>
                      <th className="pb-2">SEVERITY</th>
                      <th className="pb-2">DESCRIPTION</th>
                      <th className="pb-2">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userAlerts.map((alt) => (
                      <tr key={alt.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                        <td className="py-3 font-bold text-park-navy">{alt.alertType}</td>
                        <td className="py-3 text-slate-400 font-semibold">{alt.time}</td>
                        <td className="py-3">
                          <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                            alt.severity === 'HIGH'
                              ? 'bg-red-50 text-park-danger'
                              : alt.severity === 'MEDIUM'
                              ? 'bg-amber-50 text-park-warning'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {alt.severity}
                          </span>
                        </td>
                        <td className="py-3 text-slate-500 font-semibold">{alt.description}</td>
                        <td className="py-3">
                          <span className={`font-bold ${alt.resolved ? 'text-park-green' : 'text-park-danger'}`}>
                            {alt.resolved ? 'Resolved' : 'Active Breach'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>

        {/* Floating/Collapsible Board Simulator Panel */}
        {isSimulatorOpen && (
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-park-navy mb-2">Hardware Tester</h3>
              <p className="text-xs text-slate-400 font-medium mb-4 leading-relaxed">
                Interact with the virtual ESP32 device node below to send mock inputs (RFID, vibrations, locks) and watch the User Dashboard react in real-time.
              </p>
              <SimulatorBoard />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
