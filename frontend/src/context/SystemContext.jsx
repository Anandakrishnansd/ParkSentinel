import React, { createContext, useContext, useState, useEffect } from 'react';

const SystemContext = createContext();

export const useSystem = () => useContext(SystemContext);

export const SystemProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(true);
  const [sirenActive, setSirenActive] = useState(false);
  const [failedAuths, setFailedAuths] = useState(0);

  // User details (initially logged in for standard dashboard access, can logout/login)
  const [userProfile, setUserProfile] = useState({
    name: 'Ananda',
    email: 'ananda@parksentinel.io',
    bikeNumber: 'KL-01-AB-1234',
    rfid: 'RF12345',
    role: 'user',
    qrCodeToken: 'B8-F1-9C-E2-3A',
  });

  const login = (role) => {
    if (role === 'admin') {
      setUserProfile({
        name: 'Ananda (Admin)',
        email: 'admin@parksentinel.io',
        bikeNumber: 'N/A',
        rfid: 'RF99999',
        role: 'admin',
        qrCodeToken: 'ADMIN-TOKEN',
      });
      setActiveTab('admin-dashboard');
      addLog('User Login', 'LOW', 'Logged in successfully as Administrator.');
    } else {
      setUserProfile({
        name: 'Ananda',
        email: 'ananda@parksentinel.io',
        bikeNumber: 'KL-01-AB-1234',
        rfid: 'RF12345',
        role: 'user',
        qrCodeToken: 'B8-F1-9C-E2-3A',
      });
      setActiveTab('user-dashboard');
      addLog('User Login', 'LOW', 'Logged in successfully as Ananda.');
    }
  };

  const logout = () => {
    addLog('User Logout', 'LOW', `${userProfile?.name || 'User'} logged out.`);
    setUserProfile(null);
    setActiveTab('home');
  };

  // Mock Parking Stands / Slots (1-indexed matching prototype)
  const [stands, setStands] = useState([
    { id: '1', slotNumber: 'A-01', occupied: true, locked: true, owner: 'Ananda', rfidTag: 'RF12345', vibrationLevel: 0.1, batteryPercentage: 92, status: 'Secured', threatScore: 0.02 },
    { id: '2', slotNumber: 'A-02', occupied: false, locked: false, owner: null, rfidTag: '', vibrationLevel: 0.0, batteryPercentage: 88, status: 'Available', threatScore: 0.0 },
    { id: '3', slotNumber: 'A-03', occupied: true, locked: true, owner: 'Rahul', rfidTag: 'RF99823', vibrationLevel: 0.2, batteryPercentage: 95, status: 'Secured', threatScore: 0.05 },
    { id: '4', slotNumber: 'A-04', occupied: true, locked: false, owner: 'Sanjana', rfidTag: 'RF38492', vibrationLevel: 1.8, batteryPercentage: 79, status: 'Alert Triggered', threatScore: 0.42 },
    { id: '5', slotNumber: 'A-05', occupied: false, locked: false, owner: null, rfidTag: '', vibrationLevel: 0.0, batteryPercentage: 91, status: 'Available', threatScore: 0.0 },
    { id: '6', slotNumber: 'A-06', occupied: true, locked: true, owner: 'Sneha', rfidTag: 'RF47582', vibrationLevel: 0.1, batteryPercentage: 84, status: 'Secured', threatScore: 0.02 },
  ]);

  // System Logs & Alerts
  const [alerts, setAlerts] = useState([
    { id: 'a1', alertType: 'System Diagnostics', severity: 'LOW', time: '10:02 AM', description: 'ESP32 Node-01 connected successfully.', resolved: true },
    { id: 'a2', alertType: 'Unauthorized Movement', severity: 'HIGH', time: '10:15 AM', description: 'Bike A-04 moved slightly without QR authentication.', resolved: false },
    { id: 'a3', alertType: 'Vibration Alert', severity: 'MEDIUM', time: '10:28 AM', description: 'Moderate shaking detected on Slot A-03.', resolved: true }
  ]);

  // Real-time telemetry generator for background realism
  useEffect(() => {
    const timer = setInterval(() => {
      setStands(prevStands =>
        prevStands.map(stand => {
          if (!stand.occupied) return stand;
          
          // Add organic microscopic vibration fluctuation
          let diff = (Math.random() - 0.5) * 0.08;
          let newVib = Math.max(0.05, stand.vibrationLevel + diff);
          
          // Bound vibration for non-alert stands
          if (stand.status === 'Secured') {
            newVib = Math.min(0.4, newVib);
          }

          // Slow battery discharge
          let newBat = Math.max(10, stand.batteryPercentage - 0.001);

          return {
            ...stand,
            vibrationLevel: parseFloat(newVib.toFixed(2)),
            batteryPercentage: parseFloat(newBat.toFixed(1))
          };
        })
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // System actions helper
  const addLog = (type, severity, desc) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAlerts(prev => [
      {
        id: Math.random().toString(),
        alertType: type,
        severity: severity,
        time: timeStr,
        description: desc,
        resolved: severity !== 'HIGH'
      },
      ...prev
    ]);
  };

  // Interactive functions
  const toggleRemoteLock = (slotId) => {
    setStands(prev =>
      prev.map(stand => {
        if (stand.id === slotId) {
          const nextLock = !stand.locked;
          addLog(
            nextLock ? 'Manual Lock' : 'Manual Unlock',
            'LOW',
            `Slot ${stand.slotNumber} was ${nextLock ? 'LOCKED' : 'UNLOCKED'} via Admin Portal.`
          );
          return {
            ...stand,
            locked: nextLock,
            status: nextLock ? 'Secured' : 'Available',
            vibrationLevel: 0.1,
            threatScore: nextLock ? 0.02 : 0.0
          };
        }
        return stand;
      })
    );
  };

  const scanQRCode = (slotId) => {
    setStands(prev =>
      prev.map(stand => {
        if (stand.id === slotId) {
          const wasOccupied = stand.occupied;
          if (wasOccupied) {
            // Unlocking & checking out
            addLog('QR Checkout', 'LOW', `Owner authenticated at Slot ${stand.slotNumber}. Unlocking Servo...`);
            return {
              ...stand,
              occupied: false,
              locked: false,
              owner: null,
              rfidTag: '',
              status: 'Available',
              threatScore: 0.0,
              vibrationLevel: 0.0
            };
          } else {
            // Checking in
            addLog('QR Checkin', 'LOW', `Slot ${stand.slotNumber} reserved by ${userProfile.name}. Lock engaged.`);
            return {
              ...stand,
              occupied: true,
              locked: true,
              owner: userProfile.name,
              rfidTag: userProfile.rfid,
              status: 'Secured',
              threatScore: 0.02,
              vibrationLevel: 0.1
            };
          }
        }
        return stand;
      })
    );
  };

  const simulateVibration = (slotId, intensity) => {
    setStands(prev =>
      prev.map(stand => {
        if (stand.id === slotId) {
          const newThreat = intensity > 7 ? 0.85 : intensity > 4 ? 0.45 : 0.15;
          const status = intensity > 7 ? 'Unauthorized Access' : intensity > 4 ? 'Alert Triggered' : 'Secured';
          
          if (intensity > 7) {
            setSirenActive(true);
            addLog('AI Threat Prediction', 'HIGH', `CRITICAL: High vibration & motion anomaly on Slot ${stand.slotNumber}. Possible theft!`);
          } else if (intensity > 3) {
            addLog('AI Threat Prediction', 'MEDIUM', `Suspicious shaking detected on Slot ${stand.slotNumber}. Alert issued.`);
          } else {
            addLog('IoT Telemetry Alert', 'LOW', `Minor vibration detected on Slot ${stand.slotNumber}.`);
          }

          return {
            ...stand,
            vibrationLevel: intensity,
            threatScore: newThreat,
            status: status
          };
        }
        return stand;
      })
    );
  };

  const simulateFailedUnlock = (slotId) => {
    setFailedAuths(prev => {
      const nextVal = prev + 1;
      if (nextVal >= 3) {
        setSirenActive(true);
        simulateVibration(slotId, 8.2);
        addLog('Repeated Authentication Failure', 'HIGH', `Lockout triggered at Slot ${stands.find(s => s.id === slotId)?.slotNumber} due to 3+ failed RFID reads.`);
      } else {
        addLog('Invalid RFID Authentication', 'MEDIUM', `Failed card read attempt at Slot ${stands.find(s => s.id === slotId)?.slotNumber}.`);
      }
      return nextVal;
    });
  };

  const resetStand = (slotId) => {
    setSirenActive(false);
    setFailedAuths(0);
    setStands(prev =>
      prev.map(stand => {
        if (stand.id === slotId) {
          addLog('System Diagnostics', 'LOW', `Slot ${stand.slotNumber} security state reset to Normal.`);
          return {
            ...stand,
            vibrationLevel: 0.1,
            threatScore: stand.occupied ? 0.02 : 0.0,
            status: stand.occupied ? 'Secured' : 'Available',
            locked: stand.occupied
          };
        }
        return stand;
      })
    );
  };

  const reserveSpot = (slotNumber) => {
    const slot = stands.find(s => s.slotNumber === slotNumber);
    if (slot && !slot.occupied) {
      scanQRCode(slot.id);
      return true;
    }
    return false;
  };

  return (
    <SystemContext.Provider value={{
      activeTab,
      setActiveTab,
      isSimulatorOpen,
      setIsSimulatorOpen,
      sirenActive,
      setSirenActive,
      userProfile,
      stands,
      alerts,
      failedAuths,
      login,
      logout,
      toggleRemoteLock,
      scanQRCode,
      simulateVibration,
      simulateFailedUnlock,
      resetStand,
      reserveSpot,
      addLog
    }}>
      {children}
    </SystemContext.Provider>
  );
};
