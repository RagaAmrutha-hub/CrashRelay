import React from 'react';
import { ArrowRight, Globe, Zap, ShieldCheck, Radio } from 'lucide-react';
import Features from './Features';

export default function LandingPage({ setCurrentPage }) {
  const stats = [
    { label: 'Connected Drivers', value: '42K+', icon: Globe, color: 'text-accentBlue' },
    { label: 'Alert Speed', value: '1.4s', icon: Zap, color: 'text-accentRed' },
    { label: 'Crashes Avoided', value: '1.4K+', icon: ShieldCheck, color: 'text-accentGreen' },
    { label: 'Active Vehicles', value: '12K+', icon: Radio, color: 'text-accentOrange' },
  ];

  return (
    <div className="relative min-h-screen bg-background text-textPrimary">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-br from-accentOrange/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-accentBlue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-accentBlue shadow-sm shadow-accentBlue/10">
              ✨ New Safety Solution
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              Prevent <span className="text-accentBlue">Accidents</span> <br /> Before They Happen
            </h1>

            <p className="max-w-xl text-lg leading-8 text-lightText">
              CrashRelay turns every connected vehicle into a safety beacon. We detect incidents in real-time, alert nearby drivers, and help fleets avoid secondary collisions with predictive road intelligence.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => setCurrentPage('dashboard')}
                className="group inline-flex items-center justify-center gap-2 rounded-3xl bg-accentBlue px-8 py-4 text-base font-semibold text-white shadow-lg shadow-accentBlue/20 transition hover:-translate-y-0.5 hover:brightness-95"
              >
                <span>Launch Dashboard</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => setCurrentPage('dashboard')}
                className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-surface/80 px-8 py-4 text-base font-semibold text-textPrimary transition hover:border-accentOrange/20 hover:bg-surface/95"
              >
                Try Demo
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="glass-card rounded-3xl border border-surfaceBorder px-5 py-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Built for</p>
                <p className="mt-2 text-lg font-semibold text-textPrimary">Smart cities, fleet ops, and emergency response.</p>
              </div>
              <div className="glass-card rounded-3xl border border-surfaceBorder px-5 py-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.32em] text-textSecondary">Why it works</p>
                <p className="mt-2 text-lg font-semibold text-textPrimary">Adaptive alerts with cloud-native routing and predictive safety fences.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface shadow-2xl shadow-black/20">
              <div className="absolute inset-0 bg-gradient-to-br from-accentOrange/10 via-transparent to-transparent" />
              <div className="relative flex h-[420px] flex-col justify-between p-10">
                <div className="space-y-4">
                  <span className="inline-flex rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-textSecondary">
                    Realtime Vehicle Shield
                  </span>
                  <h2 className="text-3xl font-bold text-darkText">Connected traffic, safer routes, smarter dispatch.</h2>
                  <p className="max-w-lg text-sm leading-6 text-lightText">
                    A premium command center experience for teams that need instant situational awareness and automated hazard warnings.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-surface/90 p-4 shadow-inner shadow-black/20">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-textSecondary">Live alerts</p>
                    <p className="mt-3 text-2xl font-bold text-textPrimary">4x faster</p>
                  </div>
                  <div className="rounded-3xl bg-surface/90 p-4 shadow-inner shadow-black/20">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-textSecondary">Safety radius</p>
                    <p className="mt-3 text-2xl font-bold text-textPrimary">2 km</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="glass-card rounded-3xl border border-surfaceBorder px-6 py-7 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl ${stat.color} bg-opacity-10`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <p className="text-3xl font-bold text-textPrimary">{stat.value}</p>
                <p className="mt-2 text-sm text-textSecondary">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      <Features />
    </div>
  );
}
