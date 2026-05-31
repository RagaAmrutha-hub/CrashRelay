import React, { useEffect } from 'react';
import { ShieldAlert, Volume2, X, AlertTriangle, Navigation, MapPin } from 'lucide-react';

export default function AlertPopup({ notification, onClose }) {
  useEffect(() => {
    if (!notification) return;

    let audioCtx = null;
    let osc = null;
    let gainNode = null;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      osc = audioCtx.createOscillator();
      gainNode = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.linearRampToValueAtTime(910, now + 0.2);
      osc.frequency.linearRampToValueAtTime(620, now + 0.4);
      osc.frequency.linearRampToValueAtTime(910, now + 0.6);
      osc.frequency.linearRampToValueAtTime(620, now + 0.8);
      osc.frequency.linearRampToValueAtTime(300, now + 1.2);

      gainNode.gain.setValueAtTime(0.08, now);
      gainNode.gain.linearRampToValueAtTime(0.08, now + 0.8);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

      osc.start(now);
      osc.stop(now + 1.4);
    } catch (e) {
      console.warn('Audio context blocked or unsupported.', e);
    }

    return () => {
      if (osc) {
        try { osc.stop(); } catch (e) {}
      }
      if (audioCtx) {
        try { audioCtx.close(); } catch (e) {}
      }
    };
  }, [notification, onClose]);

  if (!notification) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md px-4 sm:px-0" role="status" aria-live="assertive">
      <div className="relative overflow-hidden rounded-[2rem] bg-surface p-6 shadow-2xl shadow-black/40 backdrop-blur-xl border border-accentRed/30">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accentRed via-red-500 to-accentOrange animate-pulse" />
        <div className="absolute -left-16 -top-16 h-32 w-32 rounded-full bg-accentRed/10 blur-3xl pointer-events-none" />

        <div className="flex items-start gap-4">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl bg-accentRed/15 text-accentRed border border-accentRed/30">
            <ShieldAlert className="h-6 w-6 animate-pulse" />
            <span className="absolute inset-0 rounded-3xl border border-accentRed/40 animate-ping opacity-70" />
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accentRed">
                <AlertTriangle className="h-4 w-4" />
                Accident Detected Ahead
              </span>
              <button
                onClick={onClose}
                className="rounded-2xl p-2 text-textSecondary transition hover:bg-white/10 hover:text-white"
                aria-label="Close alert"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-white">{notification.title}</h3>
              <p className="text-sm leading-6 text-textSecondary">{notification.body}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] text-textSecondary">
              <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2">
                <Navigation className="h-4 w-4 text-accentOrange animate-pulse" />
                <span>Geofence: <strong className="text-white">2.0 km</strong></span>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2">
                <MapPin className="h-4 w-4 text-accentBlue" />
                <span>Grid: <strong className="text-white">37.77, -122.41</strong></span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-textSecondary">
              <span className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-accentRed" />
                Warning siren active
              </span>
              <div className="flex items-center gap-1 text-accentRed">
                <span className="block h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                <span className="block h-1.5 w-1.5 rounded-full bg-current animate-pulse delay-150" />
                <span className="block h-1.5 w-1.5 rounded-full bg-current animate-pulse delay-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
