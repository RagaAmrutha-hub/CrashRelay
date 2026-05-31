import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Radio,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import {
  saveAccidentAlert,
  subscribeToAlerts,
  subscribeToVehicles,
  updateVehicleAlertState,
  clearAllSimulations,
  clearNotifications,
} from '../firebase';
import EmergencyServices from './EmergencyServices';
import InteractiveMap from './InteractiveMap';

export default function Dashboard() {
  const [alerts, setAlerts] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  useEffect(() => {
    const unsubscribeAlerts = subscribeToAlerts((data) => setAlerts(data));
    const unsubscribeVehicles = subscribeToVehicles((data) => setVehicles(data));

    return () => {
      unsubscribeAlerts();
      unsubscribeVehicles();
    };
  }, []);

  useEffect(() => {
    if (vehicles.length === 0) return;

    const activeAlerts = alerts.filter((a) => a.active);
    vehicles.forEach((vehicle) => {
      let isNearAlert = false;
      activeAlerts.forEach((alert) => {
        const dist = calculateDistance(alert.lat, alert.lng, vehicle.lat, vehicle.lng);
        if (dist <= alert.affectedRadiusKm) {
          isNearAlert = true;
        }
      });
      if (vehicle.isNearAlert !== isNearAlert) {
        updateVehicleAlertState(vehicle.id, isNearAlert);
      }
    });
  }, [alerts, vehicles]);

  const triggerAccidentSimulation = async (customTitle, lat, lng) => {
    setIsSimulating(true);
    const titles = [
      'Rear-End Collision (Hwy 101)',
      'Intersection Pileup (Market St)',
      'Lane Blockage (Van Ness)',
      'Broadside Crash (Mission St)',
      'Disabled EV in Fast Lane',
    ];
    const descriptions = [
      'Airbag deployment detected. Traffic blocking two lanes.',
      'Multiple carriers involved. Response teams en route.',
      'Stalled vehicle hazard. Slow down and reroute.',
      'Emergency dispatch initiated. Avoid the area.',
      'Sensor array flagged a high-impact injury event.',
    ];
    const title = customTitle === 'Quick Simulate'
      ? titles[Math.floor(Math.random() * titles.length)]
      : customTitle;
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    const severity = ['Critical', 'Major', 'Warning'][Math.floor(Math.random() * 3)];

    await saveAccidentAlert({
      title,
      description,
      lat,
      lng,
      severity,
      affectedRadiusKm: 2.0,
      active: true,
    });
  };

  const handleQuickSimulation = async () => {
    const mapBounds = { minLat: 37.75, maxLat: 37.8, minLng: -122.46, maxLng: -122.39 };
    const lat = mapBounds.minLat + 0.015 + Math.random() * 0.02;
    const lng = mapBounds.minLng + 0.015 + Math.random() * 0.04;
    await triggerAccidentSimulation('Quick Simulate', lat, lng);
  };

  const handleClearSimulation = () => {
    clearAllSimulations();
    clearNotifications();
    setIsSimulating(false);
  };

  const activeAlertsCount = alerts.filter((a) => a.active).length;
  const warnedVehicles = vehicles.filter((v) => v.isNearAlert).length;
  const latestAlert = alerts[0] || null;

  const summaryStats = [
    {
      label: 'Active Alerts',
      value: activeAlertsCount,
      icon: ShieldAlert,
      accent: 'bg-accentRed/10 text-accentRed',
    },
    {
      label: 'Connected Vehicles',
      value: vehicles.length,
      icon: Radio,
      accent: 'bg-accentBlue/10 text-accentBlue',
    },
    {
      label: 'Safety Radius',
      value: '2.0 km',
      icon: ShieldCheck,
      accent: 'bg-accentGreen/10 text-accentGreen',
    },
    {
      label: 'Emergency Units',
      value: '6 units',
      icon: Activity,
      accent: 'bg-accentOrange/10 text-accentOrange',
    },
  ];

  return (
    <div className="container-1400 px-6 py-10 space-y-10 bg-background text-textPrimary">
      <section className="glass-card card-base border border-white/10 p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="dashboard-heading space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-accentBlue">Dashboard Overview</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">Monitor your connected fleet and live incident alerts.</h1>
            <p className="max-w-3xl text-base leading-8 text-textSecondary">
              A polished command center for real-time safety operations, incident tracking, and responder coordination.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full bg-accentGreen/10 px-4 py-3 text-sm font-semibold text-accentGreen ring-1 ring-accentGreen/20">
            <span className="h-2.5 w-2.5 rounded-full bg-accentGreen" />
            System online
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {summaryStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stats-card p-6">
              <div className="flex items-center justify-between gap-4">
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-3xl ${stat.accent}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-6">
                <p className="stat-label text-xs uppercase tracking-[0.35em]">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold stat-value">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[70%_30%]">
        <section id="dashboard" className="scroll-mt-28 glass-card card-base border border-white/10 p-8 shadow-2xl">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-textSecondary">
                Command Center
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold text-white">CrashRelay Operations</h2>
                <p className="max-w-3xl text-base leading-8 text-textSecondary">
                  Simulate incidents, monitor active alerts, and keep your fleet informed with live map insights.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleQuickSimulation}
                  className="inline-flex items-center justify-center rounded-3xl bg-accentRed px-6 py-3 text-base font-semibold text-white shadow-lg shadow-accentRed/20 transition hover:brightness-95"
                >
                  Simulate Accident
                </button>
                <button
                  type="button"
                  onClick={handleClearSimulation}
                  className="inline-flex items-center justify-center rounded-3xl border border-white/10 px-6 py-3 text-base font-semibold text-textPrimary transition hover:bg-white/5"
                >
                  Clear Simulation
                </button>
                <a
                  href="#dashboard"
                  className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-base font-semibold text-textPrimary transition hover:bg-white/10"
                >
                  Launch Dashboard
                </a>
              </div>
            </div>

            <div className="glass-card card-base border border-white/10 bg-gradient-to-br from-accentBlue/90 via-sky-500 to-cyan-400 p-6 text-white shadow-2xl shadow-cyan-500/20">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-100/90">Live Command Panel</p>
                <h3 className="text-3xl font-semibold">Empowering safer road networks with intelligent alerts.</h3>
                <p className="max-w-2xl text-sm leading-7 text-cyan-100/90">
                  Connect the map, alerts, and responder teams in one accessible view. Every accident simulation is designed to keep operations visible and actionable.
                </p>
              </div>
            </div>

            <div className="glass-card card-base border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-transparent p-4 shadow-inner shadow-black/20">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Interactive Incident Map</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Live roadway awareness</h2>
                </div>
                <button
                  type="button"
                  onClick={handleClearSimulation}
                  className="rounded-3xl border border-white/10 bg-surface px-4 py-2 text-sm font-semibold text-textPrimary transition hover:bg-white/10"
                >
                  Clear Simulation
                </button>
              </div>
              <div className="h-[520px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-surfaceSoft/80">
                <InteractiveMap
                  alerts={alerts}
                  vehicles={vehicles}
                  onMapClick={triggerAccidentSimulation}
                  isSimulating={isSimulating}
                />
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="glass-card card-base border border-white/10 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Active Alerts Panel</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Risk overview</h2>
              </div>
              <span className="rounded-full bg-accentRed/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-accentRed">Priority</span>
            </div>

            <div className="mt-6 space-y-4">
              {alerts.slice(0, 4).map((alert) => (
                <div key={alert.id} className="rounded-3xl border border-white/10 bg-surface/90 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{alert.title}</p>
                      <p className="mt-1 text-sm text-textSecondary">{alert.severity} • {alert.affectedRadiusKm} km radius</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] ${
                      alert.severity === 'Critical'
                        ? 'bg-accentRed/15 text-accentRed'
                        : alert.severity === 'Major'
                        ? 'bg-accentOrange/15 text-accentOrange'
                        : 'bg-accentBlue/15 text-accentBlue'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
              ))}
              {alerts.length === 0 && (
                <div className="rounded-3xl border border-dashed border-white/10 bg-surface/90 p-6 text-center text-textSecondary">
                  No active incidents in the current operational area.
                </div>
              )}
            </div>
          </div>

          <div className="glass-card card-base border border-white/10 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Recent Incidents</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Latest alerts</h2>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-textSecondary">{alerts.length}</span>
            </div>

            <div className="mt-6 space-y-4">
              {alerts.slice(0, 3).map((alert) => (
                <div key={alert.id} className="rounded-3xl bg-surface/90 p-4">
                  <p className="text-sm font-semibold text-white">{alert.title}</p>
                  <p className="mt-1 text-sm text-textSecondary truncate">{alert.description}</p>
                </div>
              ))}
              {alerts.length === 0 && (
                <div className="rounded-3xl border border-dashed border-white/10 bg-surface/90 p-6 text-center text-textSecondary">
                  No recent incidents yet. Start simulation to populate the feed.
                </div>
              )}
            </div>
          </div>
        </aside>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card card-base border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Connected Vehicles</p>
              <h3 className="mt-3 card-title font-semibold text-white">{vehicles.length}</h3>
            </div>
            <div className="rounded-3xl bg-accentBlue/10 px-4 py-2 text-sm font-semibold text-accentBlue">Fleet</div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-textSecondary">
            <p>Vehicles reporting: {vehicles.length}</p>
            <p>Warnings in effect: {warnedVehicles}</p>
            <p>Average response window: 1.8 min</p>
          </div>
        </div>

        <div className="glass-card card-base border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Emergency Services</p>
              <h3 className="mt-3 card-title font-semibold text-white">6 units</h3>
            </div>
            <div className="rounded-3xl bg-accentGreen/10 px-4 py-2 text-sm font-semibold text-accentGreen">Ready</div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-textSecondary">
            <p>Nearest responder: 2.1 km</p>
            <p>Police response time: 4 min</p>
            <p>Ambulance standby: 3 units</p>
          </div>
        </div>

        <div className="glass-card card-base border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">System Status</p>
              <h3 className="mt-3 card-title font-semibold text-white">Nominal</h3>
            </div>
            <div className="rounded-3xl bg-accentOrange/10 px-4 py-2 text-sm font-semibold text-accentOrange">Stable</div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-textSecondary">
            <p>Network latency: 72 ms</p>
            <p>Data refresh interval: 6 sec</p>
            <p>Signal integrity: 99.8%</p>
          </div>
        </div>
      </div>

      <section id="about" className="scroll-mt-28 glass-card card-base border border-white/10 p-8 shadow-2xl">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">About CrashRelay</p>
            <h2 className="text-3xl font-semibold text-white">Operations-focused accident monitoring for modern fleets</h2>
            <p className="max-w-3xl text-base leading-8 text-textSecondary">
              CrashRelay combines real-time telemetry, predictive alerting and emergency coordination into a premium operations dashboard built for command centers and response teams.
            </p>
          </div>
          <div className="space-y-4 card-base border border-white/10 bg-surface/90 p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-textSecondary">Road safety coverage</span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-textSecondary">24/7</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-textSecondary">Incident detection rate</span>
              <span className="font-semibold text-white">99.3%</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-textSecondary">Responder coordination</span>
              <span className="font-semibold text-white">Real-time</span>
            </div>
          </div>
        </div>
      </section>

      <EmergencyServices latestAlert={latestAlert} />
    </div>
  );
}
