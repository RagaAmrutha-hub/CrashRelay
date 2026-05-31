import React, { useState } from 'react';
import { ShieldAlert, Activity, Info, Menu, X } from 'lucide-react';

const navItems = [
  { target: 'dashboard', label: 'Dashboard', icon: Activity },
  { target: 'emergency', label: 'Emergency Services', icon: ShieldAlert },
  { target: 'about', label: 'About', icon: Info },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-surface/95 text-white shadow-black/20 shadow-lg backdrop-blur-xl lg:static lg:h-screen lg:w-72 lg:border-r lg:border-b-0">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:max-w-none lg:flex-col lg:items-stretch lg:justify-between lg:px-5 lg:py-8">
        <div className="flex items-center justify-between w-full gap-4 lg:flex-col lg:items-start">
          <a href="#dashboard" className="flex items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-white/10">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accentBlue/15 text-accentBlue shadow-sm shadow-accentBlue/10">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-base font-bold tracking-tight text-textPrimary">
                CrashRelay
              </div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-textSecondary">
                Ops Command
              </div>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-white shadow-sm transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-between lg:pt-6">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  className="flex items-center gap-3 rounded-3xl px-4 py-4 text-sm font-semibold text-white/90 transition hover:text-white hover:bg-white/5"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="mt-6 space-y-4">
            <a
              href="#dashboard"
              className="inline-flex w-full items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-textPrimary transition hover:bg-white/10"
            >
              Launch Dashboard
            </a>

            <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-textSecondary">
              <p className="font-semibold text-textPrimary">System status</p>
              <p className="mt-2 text-xs text-textSecondary">Realtime monitoring active — 99.8% uptime</p>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-surface/95 px-4 pb-4 pt-3 space-y-2 border-t border-white/10">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.target}
                href={`#${item.target}`}
                className="w-full flex items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-white/90 transition hover:text-white hover:bg-white/5"
                onClick={() => setIsOpen(false)}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </a>
            );
          })}
          <a
            href="#dashboard"
            className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-textPrimary transition hover:bg-white/5"
            onClick={() => setIsOpen(false)}
          >
            Launch Dashboard
          </a>
        </div>
      )}
    </nav>
  );
}
