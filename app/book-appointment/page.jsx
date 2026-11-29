'use client';

import { useEffect } from 'react';
import AppointmentBooking from '@/components/AppointmentBooking';

export default function BookAppointmentPage() {
  useEffect(() => {
    // Force scroll to top on mount — robust approach for iOS Safari
    // iOS scroll restoration can fire after useEffect, so we use
    // multiple strategies to ensure the page starts at the top.
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0; // iOS Safari fallback
    };

    // Immediate
    scrollToTop();

    // After iOS scroll restoration (fires after a rAF + microtask)
    requestAnimationFrame(() => {
      scrollToTop();
      // One more frame to catch late iOS restoration
      requestAnimationFrame(scrollToTop);
    });
  }, []);

  return <AppointmentBooking />;
}