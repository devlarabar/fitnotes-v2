'use client';

import React, { useState } from 'react';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { cn, SectionHeader } from './ui';
import { PeriodNavigation } from './ui/period-navigation';
import { CenteredSpinner } from './ui/spinner';
import { formatIsoDate } from '@/app/lib/date';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface Props {
  onDateSelect: (date: Date) => void;
}

export default function Calendar({ onDateSelect }: Props) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { workouts, loading } = useWorkoutData();

  const workoutDates = new Set(workouts.map(w => w.date));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Build calendar grid
  const calendarDays = [];

  // Previous month days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    calendarDays.push({
      day,
      isCurrentMonth: false,
      date: new Date(year, month - 1, day)
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: true,
      date: new Date(year, month, day)
    });
  }

  // Next month days to fill grid
  const remainingDays = 42 - calendarDays.length; // 6 rows * 7 days
  for (let day = 1; day <= remainingDays; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      date: new Date(year, month + 1, day)
    });
  }

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const hasWorkout = (date: Date): boolean => {
    return workoutDates.has(formatIsoDate(date));
  };

  const handleDateClick = (date: Date, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return;
    onDateSelect(date);
  };

  if (loading) {
    return <CenteredSpinner size="lg" />;
  }

  const today = new Date();
  const isCurrentMonthShown =
    year === today.getFullYear() && month === today.getMonth();

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Calendar"
        subtitle="Track your workout history"
      />

      <PeriodNavigation
        title={`${MONTHS[month]} ${year}`}
        onPrevious={goToPreviousMonth}
        onNext={goToNextMonth}
        onToday={isCurrentMonthShown ? undefined : goToToday}
      />

      <div className="grid grid-cols-7 gap-y-2">
        {DAYS.map((day, index) => (
          <div key={index} className="py-2 text-center text-sm text-text-muted">
            {day}
          </div>
        ))}

        {calendarDays.map((item, idx) => {
          const workout = item.isCurrentMonth && hasWorkout(item.date);

          return (
            <button
              key={idx}
              type="button"
              disabled={!item.isCurrentMonth}
              onClick={() => handleDateClick(item.date, item.isCurrentMonth)}
              className={cn(
                `mx-auto flex h-14 w-14 flex-col items-center justify-center gap-1
                rounded-xl text-lg transition-colors enabled:cursor-pointer
                enabled:hover:bg-bg-secondary`,
                {
                  'text-text-faint': !item.isCurrentMonth,
                  'text-text-muted': item.isCurrentMonth && !workout,
                  'font-bold text-text-primary': workout,
                  'outline-2 -outline-offset-2 outline-accent-primary':
                    item.isCurrentMonth && isToday(item.date),
                }
              )}
            >
              {item.day}
              <span
                className={cn('h-1.5 w-1.5 rounded-full', {
                  'bg-accent-primary': workout,
                })}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
