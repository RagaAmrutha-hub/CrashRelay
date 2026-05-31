import React from 'react';
import { ShieldAlert, Heart, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-surfaceBorder bg-background py-12 text-textSecondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accentBlue/15 text-accentBlue shadow-lg shadow-accentBlue/15">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-textPrimary">Crash<span className="text-accentBlue">Relay</span></p>
                <p className="text-sm text-textSecondary">A premium alert platform for safer roads.</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-6 text-textSecondary">
              Real-time accident alerts, emergency coordination, and fleet-safe routing in a polished command center experience.
            </p>
            <div className="flex items-center gap-2 text-xs text-textSecondary">
              <Code className="h-4 w-4" />
              <span>React • Tailwind • Firebase</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-textPrimary mb-4">Product</h3>
            <ul className="space-y-3 text-sm text-textSecondary">
              <li><a href="#" className="transition hover:text-white">Real-Time Alerts</a></li>
              <li><a href="#" className="transition hover:text-white">Emergency Services</a></li>
              <li><a href="#" className="transition hover:text-white">Live Dashboard</a></li>
              <li><a href="#" className="transition hover:text-white">API Integration</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-textPrimary mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-textSecondary">
              <li><a href="#" className="transition hover:text-white">Documentation</a></li>
              <li><a href="#" className="transition hover:text-white">GitHub Repo</a></li>
              <li><a href="#" className="transition hover:text-white">Contact</a></li>
              <li><a href="#" className="transition hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-surfaceBorder pt-8 text-sm text-textSecondary sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="text-textSecondary">© {new Date().getFullYear()} CrashRelay.</span>
            <Heart className="h-4 w-4 text-accentRed" />
            <span className="text-textSecondary">Designed for safer roads.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="transition hover:text-white">Terms</a>
            <a href="#" className="transition hover:text-white">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
