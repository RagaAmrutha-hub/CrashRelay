// CrashRelay Firebase & LocalStorage Real-Time Fallback Integration
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, limit, getDocs } from 'firebase/firestore';

// Firebase configuration structure (using placeholder values for the MVP demo)
// In production, these should be replaced with real environment variables (e.g. import.meta.env.VITE_FIREBASE_API_KEY)
const firebaseConfig = {
  apiKey: "AIzaSyMockKeyCrashRelay2026HereJustForDemo",
  authDomain: "crashrelay-mvp.firebaseapp.com",
  projectId: "crashrelay-mvp",
  storageBucket: "crashrelay-mvp.appspot.com",
  messagingSenderId: "582910482910",
  appId: "1:582910482910:web:8e3d810a9c8b7f6e5d4c"
};

let app;
let db;
let isMock = false;

try {
  // Check if we are running in an environment that has actual custom keys (not mock placeholders)
  const isRealFirebaseConfigured = 
    import.meta.env?.VITE_FIREBASE_API_KEY && 
    import.meta.env?.VITE_FIREBASE_API_KEY !== "YOUR_API_KEY";

  if (isRealFirebaseConfigured) {
    const realConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };
    app = initializeApp(realConfig);
    db = getFirestore(app);
    console.log("🔥 Firebase initialized successfully in production mode.");
  } else {
    throw new Error("Using mock configuration fallback.");
  }
} catch (error) {
  isMock = true;
  console.warn("⚠️ Firebase configuration missing/incomplete. CrashRelay is running in local high-fidelity mock fallback mode.");
}

// -------------------------------------------------------------
// LOCALSTORAGE PUB-SUB MOCK ENGINE FOR FIRESTORE
// -------------------------------------------------------------
const listeners = {};

const triggerListeners = (colName, data) => {
  if (listeners[colName]) {
    listeners[colName].forEach(cb => cb(data));
  }
};

const getLocalStorageCollection = (colName) => {
  try {
    const data = localStorage.getItem(`crashrelay_${colName}`);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

const saveLocalStorageCollection = (colName, data) => {
  localStorage.setItem(`crashrelay_${colName}`, JSON.stringify(data));
  triggerListeners(colName, data);
};

// Seed default active vehicles if they don't exist yet
if (isMock) {
  const currentVehicles = getLocalStorageCollection('vehicles');
  if (currentVehicles.length === 0) {
    const defaultVehicles = [
      { id: 'v1', name: 'Audi E-Tron (V1)', lat: 37.7749, lng: -122.4194, speed: '45 mph', driver: 'Alex R.', status: 'Active', isNearAlert: false },
      { id: 'v2', name: 'Tesla Model 3 (V2)', lat: 37.7820, lng: -122.4280, speed: '52 mph', driver: 'Sarah K.', status: 'Active', isNearAlert: false },
      { id: 'v3', name: 'Ford Mach-E (V3)', lat: 37.7680, lng: -122.4080, speed: '0 mph', driver: 'Marcus L.', status: 'Stopped', isNearAlert: false },
      { id: 'v4', name: 'BMW i4 (V4)', lat: 37.7895, lng: -122.4010, speed: '38 mph', driver: 'Elena G.', status: 'Active', isNearAlert: false },
      { id: 'v5', name: 'Hyundai Ioniq 5 (V5)', lat: 37.7599, lng: -122.4290, speed: '41 mph', driver: 'David J.', status: 'Active', isNearAlert: false },
      { id: 'v6', name: 'Lucid Air (V6)', lat: 37.7710, lng: -122.4350, speed: '48 mph', driver: 'Tariq M.', status: 'Active', isNearAlert: false },
      { id: 'v7', name: 'Tesla Model Y (V7)', lat: 37.7950, lng: -122.4210, speed: '30 mph', driver: 'Sophia W.', status: 'Active', isNearAlert: false },
      { id: 'v8', name: 'Chevrolet Bolt (V8)', lat: 37.7612, lng: -122.3990, speed: '12 mph', driver: 'Kevin B.', status: 'Active', isNearAlert: false },
    ];
    saveLocalStorageCollection('vehicles', defaultVehicles);
  }

  // Seed default alerts if they don't exist yet
  const currentAlerts = getLocalStorageCollection('alerts');
  if (currentAlerts.length === 0) {
    const defaultAlerts = [
      {
        id: 'a1',
        title: 'Collision Detected (Simulated)',
        description: 'Multi-vehicle crash on Hwy 101 N near Harrison St.',
        lat: 37.7715,
        lng: -122.4150,
        severity: 'Critical',
        timestamp: Date.now() - 3600000 * 2, // 2 hours ago
        active: true,
        affectedRadiusKm: 2.0,
      }
    ];
    saveLocalStorageCollection('alerts', defaultAlerts);
  }
}

// -------------------------------------------------------------
// FIRESTORE API WRAPPERS (Transparent fallback based on `isMock`)
// -------------------------------------------------------------

export const saveAccidentAlert = async (alertData) => {
  if (!isMock) {
    try {
      const docRef = await addDoc(collection(db, 'alerts'), {
        ...alertData,
        timestamp: Date.now()
      });
      return { id: docRef.id, ...alertData };
    } catch (e) {
      console.error("Firestore save failed, using local fallback: ", e);
    }
  }

  // Local storage mock flow
  const alerts = getLocalStorageCollection('alerts');
  const newAlert = {
    id: 'a_' + Math.random().toString(36).substr(2, 9),
    ...alertData,
    timestamp: Date.now(),
    active: true
  };
  
  alerts.unshift(newAlert); // Newest first
  saveLocalStorageCollection('alerts', alerts);
  
  // Trigger FCM simulation
  triggerMockNotification(newAlert);
  
  return newAlert;
};

export const subscribeToAlerts = (callback) => {
  if (!isMock) {
    const q = query(collection(db, 'alerts'), orderBy('timestamp', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const alerts = [];
      snapshot.forEach((doc) => {
        alerts.push({ id: doc.id, ...doc.data() });
      });
      callback(alerts);
    });
  }

  // Mock real-time subscription
  const colName = 'alerts';
  if (!listeners[colName]) listeners[colName] = new Set();
  
  const cbWrapper = (data) => callback([...data].sort((a,b) => b.timestamp - a.timestamp));
  listeners[colName].add(cbWrapper);
  
  // Call immediately with current data
  cbWrapper(getLocalStorageCollection('alerts'));
  
  // Return unsubscribe function
  return () => {
    listeners[colName].delete(cbWrapper);
  };
};

export const subscribeToVehicles = (callback) => {
  if (!isMock) {
    return onSnapshot(collection(db, 'vehicles'), (snapshot) => {
      const vehicles = [];
      snapshot.forEach((doc) => {
        vehicles.push({ id: doc.id, ...doc.data() });
      });
      callback(vehicles);
    });
  }

  const colName = 'vehicles';
  if (!listeners[colName]) listeners[colName] = new Set();
  
  const cbWrapper = (data) => callback(data);
  listeners[colName].add(cbWrapper);
  
  callback(getLocalStorageCollection('vehicles'));
  
  return () => {
    listeners[colName].delete(cbWrapper);
  };
};

export const updateVehicleAlertState = (vehicleId, isNearAlert) => {
  const vehicles = getLocalStorageCollection('vehicles');
  const updated = vehicles.map(v => {
    if (v.id === vehicleId) {
      return { ...v, isNearAlert };
    }
    return v;
  });
  saveLocalStorageCollection('vehicles', updated);
};

export const clearAllSimulations = () => {
  if (isMock) {
    saveLocalStorageCollection('alerts', []);
    // Reset vehicle status
    const vehicles = getLocalStorageCollection('vehicles').map(v => ({ ...v, isNearAlert: false }));
    saveLocalStorageCollection('vehicles', vehicles);
  }
};

// -------------------------------------------------------------
// FIREBASE CLOUD MESSAGING (FCM) SIMULATOR
// -------------------------------------------------------------
const notificationListeners = new Set();

export const subscribeToNotifications = (callback) => {
  notificationListeners.add(callback);
  return () => {
    notificationListeners.delete(callback);
  };
};

export const triggerMockNotification = (alertData) => {
  const notification = {
    id: 'n_' + Math.random().toString(36).substr(2, 9),
    title: 'CRASHRELAY EMERGENCY ALERT 🚨',
    body: `Warning: ${alertData.title}. Avoid nearby road segments!`,
    accidentId: alertData.id,
    lat: alertData.lat,
    lng: alertData.lng,
    timestamp: Date.now()
  };

  notificationListeners.forEach(cb => cb(notification));
};

// Clear all active notifications (calls subscribers with null)
export const clearNotifications = () => {
  notificationListeners.forEach(cb => cb(null));
};

export { app, db, isMock };
