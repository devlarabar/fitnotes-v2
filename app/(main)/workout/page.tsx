'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { useUser } from '@/app/contexts/user-context';
import { useTrainerAccess } from '@/app/hooks/use-trainer-access';
import { formatIsoDate, parseIsoDate } from '@/app/lib/date';
import { PeriodNavigation } from '@/app/components/ui/period-navigation';
import { WorkoutDayView } from '@/app/components/workout-day-view';
import { ExerciseTracker } from '@/app/components/workout/exercise-tracker';
import { DayComment } from '@/app/components/day-comment';
import { DaySwipe } from '@/app/components/day-swipe';
import { Plus } from 'lucide-react';
import { Button } from '@/app/components/ui';
import { Switch } from '@/app/components/ui/switch';
import { CenteredSpinner } from '@/app/components/ui/spinner';
import { toast } from 'sonner';

function WorkoutPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const viewDateStr = searchParams.get('date') ?? formatIsoDate(new Date());
  const viewDate = parseIsoDate(viewDateStr);
  const exerciseIdParam = searchParams.get('exerciseId');
  const openedFromPicker = searchParams.has('categoryId');

  const { user, trainee, hasTrainer } = useUser();
  const isTrainer = user?.role === 'trainer';

  const { exercises, workouts, dayComments, loading } = useWorkoutData();
  const trackingExercise = exerciseIdParam
    ? exercises.find(e => e.id === Number(exerciseIdParam))
    : undefined;

  const trainerAccess = useTrainerAccess(viewDateStr);
  const canWrite = !isTrainer || trainerAccess.hasAccess;

  const daySets = workouts.filter(w => w.date === viewDateStr);
  const hasWorkoutsForDay = daySets.length > 0;

  const showDay = (date: string) => {
    window.history.replaceState(null, '', `?date=${date}`);
  };

  const shiftDay = (days: number) => {
    const date = parseIsoDate(viewDateStr);
    date.setDate(date.getDate() + days);
    showDay(formatIsoDate(date));
  };

  const openExercise = (exerciseId: number) => {
    window.history.pushState(
      null, '', `?date=${viewDateStr}&exerciseId=${exerciseId}`
    );
  };

  const handleOpenSelector = () => {
    router.push(`/workout/category?date=${viewDateStr}`);
  };

  const handleToggleTrainerAccess = async () => {
    try {
      await trainerAccess.toggle();
    } catch {
      toast.error('Failed to update trainer access');
    }
  };

  if (loading) {
    return <CenteredSpinner size="lg" />;
  }

  // Trainer with no trainee assigned yet
  if (isTrainer && !trainee) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <p className="text-text-muted text-center">
          No trainee assigned to your account yet.
        </p>
        <p className="text-text-subtle text-sm text-center">
          Ask your admin to set up the trainer relationship.
        </p>
      </div>
    );
  }

  if (trackingExercise) {
    return (
      <ExerciseTracker
        key={trackingExercise.id}
        exercise={trackingExercise}
        date={viewDate}
        canWrite={canWrite}
        onBack={() => openedFromPicker ? router.back() : showDay(viewDateStr)}
      />
    );
  }

  return (
    <div className="space-y-5">
      <PeriodNavigation
        title={viewDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric'
        })}
        onPrevious={() => shiftDay(-1)}
        onNext={() => shiftDay(1)}
      />

      {!isTrainer && hasTrainer && (
        <div className="flex items-center justify-between">
          <span className="text-base text-text-muted">Trainer write access</span>
          <Switch
            label="Trainer write access"
            checked={trainerAccess.hasAccess}
            onChange={handleToggleTrainerAccess}
            disabled={trainerAccess.loading || trainerAccess.toggling}
          />
        </div>
      )}

      <DayComment
        key={viewDateStr}
        date={viewDateStr}
        initialComment={dayComments.get(viewDateStr)}
        readOnly={!canWrite}
      />

      <DaySwipe date={viewDateStr} onShiftDay={shiftDay}>
        {hasWorkoutsForDay ? (
          <WorkoutDayView
            sets={daySets}
            onExerciseClick={openExercise}
            readOnly={!canWrite}
          />
        ) : (
          <div className={`flex h-52 items-center justify-center rounded-2xl
            border-2 border-dashed border-border-primary text-text-muted`}>
            No workouts recorded for this day
          </div>
        )}
      </DaySwipe>

      {canWrite && (
        <div className={`pointer-events-none fixed inset-x-0 bottom-24 z-30 flex
          justify-center md:bottom-8 md:pl-64`}>
          <Button
            size="lg"
            onClick={handleOpenSelector}
            className="pointer-events-auto rounded-full px-7 shadow-lg shadow-accent-primary/25"
          >
            <Plus size={20} />
            Add workout
          </Button>
        </div>
      )}
    </div>
  );
}

export default function WorkoutRoute() {
  return (
    <Suspense fallback={<CenteredSpinner size="lg" />}>
      <WorkoutPageContent />
    </Suspense>
  );
}
