'use client';

import { useEffect } from 'react';
import AppointmentBooking from '@/components/AppointmentBooking';

export default function BookAppointmentPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <AppointmentBooking />;
}