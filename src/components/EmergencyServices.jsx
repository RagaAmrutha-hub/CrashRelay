import React from 'react';
import { HeartPulse, Shield, Flame, Phone, MapPin, Compass, Radio } from 'lucide-react';

export default function EmergencyServices({ latestAlert }) {
  const services = [
    {
      id: 'e1',
      name: 'San Francisco General Hospital',
      type: 'hospital',
      address: '1001 Potrero Ave, SF',
      lat: 37.7554,
      lng: -122.4048,
      phone: '911 (Ext. 204)',
      status: 'Emergency Unit Ready',
      dispatchFreq: '155.340 MHz',
    },
    {
      id: 'e2',
      name: 'St. Mary’s Medical Center',
      type: 'hospital',
      address: '450 Stanyan St, SF',
      lat: 37.7725,
      lng: -122.4539,
      phone: '911 (Ext. 209)',
      status: 'ICU Beds Available (4)',
      dispatchFreq: '155.385 MHz',
    },
    {
      id: 'e3',
      name: 'UCSF Helen Diller Hospital',
      type: 'hospital',
      address: '505 Parnassus Ave, SF',
      lat: 37.7631,
      lng: -122.4578,
      phone: '911 (Ext. 211)',
      status: 'Trauma Bay Active',
      dispatchFreq: '155.400 MHz',
    },
    {
      id: 'e4',
      name: 'SFPD Mission Station',
      type: 'police',
      address: '630 Valencia St, SF',
      lat: 37.7628,
      lng: -122.4219,
      phone: '(415) 553-0123',
      status: 'Cruisers Deployed',
      dispatchFreq: '460.025 MHz',
    },
    {
      id: 'e5',
      name: 'SFPD Central Station',
      type: 'police',
      address: '766 Vallejo St, SF',
      lat: 37.7986,
      lng: -122.4099,
      phone: '(415) 553-1225',
      status: 'Cruisers Deployed',
      dispatchFreq: '460.100 MHz',
    },
    {
      id: 'e6',
      name: 'SFFD Fire Station #1',
      type: 'ambulance',
      address: '935 Folsom St, SF',
      lat: 37.7801,
      lng: -122.4042,
      phone: '(415) 558-3200',
      status: 'Ambulance Units Standby',
      dispatchFreq: '154.160 MHz',
    }
  ];

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const decoratedServices = services.map((service) => {
    let distance = null;
    if (latestAlert) {
      distance = calculateDistance(latestAlert.lat, latestAlert.lng, service.lat, service.lng);
    }
    return { ...service, distance };
  });

  const closestHospitalId = latestAlert
    ? decoratedServices.filter((s) => s.type === 'hospital').sort((a, b) => a.distance - b.distance)[0]?.id
    : null;
  const closestPoliceId = latestAlert
    ? decoratedServices.filter((s) => s.type === 'police').sort((a, b) => a.distance - b.distance)[0]?.id
    : null;

  const getIcon = (type) => {
    switch (type) {
      case 'hospital':
        return HeartPulse;
      case 'police':
        return Shield;
      case 'ambulance':
        return Flame;
      default:
        return HeartPulse;
    }
  };

  const getColors = (type) => {
    switch (type) {
      case 'hospital':
        return 'text-accentRed bg-accentRed/10 border-accentRed/20';
      case 'police':
        return 'text-accentBlue bg-accentBlue/10 border-accentBlue/20';
      case 'ambulance':
        return 'text-accentOrange bg-accentOrange/10 border-accentOrange/20';
      default:
        return 'text-textPrimary bg-surface/90 border-white/10';
    }
  };

  return (
    <div id="emergency" className="space-y-6 scroll-mt-28">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-textSecondary">Active Responder Network</p>
          <h3 className="mt-2 text-2xl font-semibold text-textPrimary">Emergency services overview</h3>
        </div>
        {latestAlert && (
          <span className="rounded-full bg-surface/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-textSecondary">
            Optimized dispatch radius
          </span>
        )}
      </div>

      <div className="emergency-grid">
        {decoratedServices.map((srv) => {
          const Icon = getIcon(srv.type);
          const isClosest = srv.id === closestHospitalId || srv.id === closestPoliceId;
          return (
            <div
              key={srv.id}
              className={`glass-card card-base border transition ${
                isClosest ? 'border-accentRed/25 bg-accentRed/5 shadow-lg shadow-accentRed/10' : 'border-white/10 bg-surface/90'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-11 w-11 min-w-[2.75rem] items-center justify-center rounded-2xl border ${getColors(srv.type)}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-sm font-semibold text-textPrimary truncate">{srv.name}</h4>
                    {isClosest && (
                      <span className="rounded-full bg-accentRed/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-accentRed">
                        Nearest
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-textSecondary flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="truncate">{srv.address}</span>
                  </p>
                  <div className="space-y-1 text-[11px] text-textSecondary font-mono">
                    <p className="flex items-center gap-1">
                      <Radio className="h-3.5 w-3.5" />
                      Dispatch: <span className="text-textPrimary">{srv.dispatchFreq}</span>
                    </p>
                    <p className="flex items-center gap-1">
                      <Compass className="h-3.5 w-3.5" />
                      Coordinates: <span className="text-textPrimary">{srv.lat.toFixed(4)}, {srv.lng.toFixed(4)}</span>
                    </p>
                  </div>
                </div>
              </div>

            <div className="mt-5 flex items-center justify-between gap-3 text-[11px] text-textSecondary">
                <span>{srv.status}</span>
                <span className="font-semibold text-textPrimary">{srv.distance !== null ? `${srv.distance.toFixed(2)} km` : 'Distance N/A'}</span>
              </div>

              <a
                href={`tel:${srv.phone}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-surfaceBorder bg-surface px-4 py-3 text-sm font-semibold text-textPrimary transition hover:bg-surface/95"
              >
                <Phone className="h-4 w-4" />
                Call Emergency Line
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
