'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { CenteredSpinner } from '@/app/components/ui/spinner';
import { formatIsoDate } from '@/app/lib/date';

const CalendarComponent = dynamic(() => import('@/app/components/calendar'), {
  ssr: false,
  loading: () => <CenteredSpinner size="lg" />
});

export default function HistoryPage() {
  const router = useRouter();

  const handleDateSelect = (date: Date) => {
    router.push(`/workout?date=${formatIsoDate(date)}`);
  };

  return <CalendarComponent onDateSelect={handleDateSelect} />;
}
