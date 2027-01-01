'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { useUser } from '@/app/contexts/user-context';
import { useTrainerAccess } from '@/app/hooks/use-trainer-access';
import { formatIsoDate, parseIsoDate } from '@/app/lib/date';
import { DayNavigation } from '@/app/components/workout/day-navigation';
import { WorkoutDayView } from '@/app/components/workout-day-view';
import { ExerciseTracker } from '@/app/components/workout/exercise-tracker';
import { DayComment } from '@/app/components/day-comment';
import { Plus } from 'lucide-react';
import { Button, Card } from '@/app/components/ui';
import { CenteredSpinner } from '@/app/components/ui/spinner';
import { toast } from 'sonner';

function WorkoutPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const viewDateStr = searchParams.get('date') ?? formatIsoDate(new Date());
  const viewDate = parseIsoDate(viewDateStr);
  const exerciseIdParam = searchParams.get('exerciseId');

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
        onBack={() => showDay(viewDateStr)}
      />
    );
  }

  const isToday = viewDateStr === formatIsoDate(new Date());

  return (
    <div className="space-y-6">
      <DayNavigation
        date={viewDate}
        isToday={isToday}
        onPrevious={() => shiftDay(-1)}
        onNext={() => shiftDay(1)}
        onToday={() => showDay(formatIsoDate(new Date()))}
      />

      {/* Trainer write access toggle — only shown to trainees who have a trainer */}
      {!isTrainer && hasTrainer && (
        <div className={`flex items-center justify-between px-5 py-4
          bg-bg-secondary rounded-2xl border border-border-secondary`}
        >
          <div>
            <p className="text-sm font-bold text-text-primary">
              Trainer write access
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              Allow your trainer to edit this day
            </p>
          </div>
          <button
            onClick={handleToggleTrainerAccess}
            disabled={trainerAccess.loading || trainerAccess.toggling}
            aria-checked={trainerAccess.hasAccess}
            role="switch"
            className={`relative inline-flex h-6 w-11 shrink-0 items-center
              rounded-full transition-colors focus:outline-none
              disabled:opacity-50 ${
              trainerAccess.hasAccess
                ? 'bg-accent-primary'
                : 'bg-bg-tertiary border border-border-primary'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white
                shadow transition-transform duration-200 ${
                trainerAccess.hasAccess ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      )}

      <DayComment
        key={viewDateStr}
        date={viewDateStr}
        initialComment={dayComments.get(viewDateStr)}
        readOnly={!canWrite}
      />

      {hasWorkoutsForDay ? (
        <WorkoutDayView
          sets={daySets}
          onExerciseClick={openExercise}
          readOnly={!canWrite}
        />
      ) : (
        <Card className={`py-20 flex flex-col items-center justify-center
          text-center border-dashed border-2 bg-transparent`}>
          <p className="text-text-muted max-w-50">
            No workouts recorded for this day
          </p>
          {canWrite && (
            <Button variant="secondary" onClick={handleOpenSelector} className="mt-6">
              Browse Exercises
            </Button>
          )}
        </Card>
      )}

      {hasWorkoutsForDay && canWrite && (
        <div className="flex justify-center">
          <Button
            variant="primary"
            onClick={handleOpenSelector}
            className="w-14 h-14 rounded-full"
          >
            <Plus size={24} />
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
