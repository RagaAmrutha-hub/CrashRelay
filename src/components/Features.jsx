import React from 'react';
import { Zap, CloudLightning, Radio, ShieldAlert, Cpu } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: Zap,
      title: 'Instant Alerts',
      desc: 'Alerts nearby drivers in under 1.5 seconds with predictive signal propagation.',
      color: 'text-accentRed',
      bgColor: 'bg-accentRed/10'
    },
    {
      icon: CloudLightning,
      title: 'Cloud Powered',
      desc: 'Distributed edge-cloud architecture for resilient, low-latency incident routing.',
      color: 'text-accentBlue',
      bgColor: 'bg-accentBlue/10'
    },
    {
      icon: Radio,
      title: 'Safety Radius',
      desc: 'Automatically shields vehicles within a 2 km response radius using geo-fenced alerts.',
      color: 'text-accentOrange',
      bgColor: 'bg-accentOrange/10'
    },
    {
      icon: ShieldAlert,
      title: 'Responder Sync',
      desc: 'Emergency services and fleets receive coordinated incident updates instantly.',
      color: 'text-accentGreen',
      bgColor: 'bg-accentGreen/10'
    },
    {
      icon: Cpu,
      title: 'Developer API',
      desc: 'Modern integrations for vehicle OEMs and fleet telematics platforms.',
      color: 'text-textPrimary',
      bgColor: 'bg-surface/90'
    }
  ];

  return (
    <section className="py-24 bg-background text-textPrimary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-accentBlue">Platform Highlights</p>
          <h2 className="text-4xl md:text-5xl font-bold text-textPrimary">
            Built for modern mobility teams that demand reliability.
          </h2>
          <p className="text-lg leading-8 text-textSecondary">
            CrashRelay powers safer road networks with real-time incident data, intelligent routing, and fleet-grade coordination.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featureList.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className={`glass-card rounded-3xl border border-surfaceBorder p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${feat.bgColor}`}
              >
                <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl ${feat.color} bg-opacity-10 bg-white/5`}>
                  <Icon className={`h-6 w-6 ${feat.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-textPrimary mb-3">{feat.title}</h3>
                <p className="text-sm leading-7 text-textSecondary">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
