import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import AlertPopup from './components/AlertPopup';
import { subscribeToNotifications } from './firebase';

export default function App() {
  const [activeNotification, setActiveNotification] = useState(null);

  useEffect(() => {
    const unsubscribeNotifications = subscribeToNotifications((notification) => {
      setActiveNotification(notification);
    });

    return () => unsubscribeNotifications();
  }, []);

  return (
    <div className="min-h-screen bg-background text-textPrimary selection:bg-accentOrange selection:text-background antialiased">
      {activeNotification && (
        <div className="fixed inset-0 pointer-events-none z-50 border-4 border-accentRed/30 animate-pulse shadow-[inset_0_0_80px_rgba(239,68,68,0.2)]" />
      )}

      <Navbar />

      <main className="relative pt-24 lg:pt-0 lg:ml-72">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-br from-accentBlue/10 via-transparent to-transparent" />
        <div className="relative z-10">
          <Dashboard />
        </div>
      </main>

      <AlertPopup
        notification={activeNotification}
        onClose={() => setActiveNotification(null)}
      />

      <Footer />
    </div>
  );
}
