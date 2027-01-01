import React, { useState } from 'react';
import { Exercise, SetFields, Workout } from '@/app/lib/schema';
import { UnderlineTabs } from '@/app/components/ui/underline-tabs';
import { TrackerHeader } from './tracker-header';
import { SetForm } from './set-form';
import { TodaySetsList } from './today-sets-list';
import { ExerciseHistory } from './exercise-history';
import { ExerciseProgress } from './exercise-progress';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { useSetActions } from '@/app/hooks/use-set-actions';
import { formatIsoDate } from '@/app/lib/date';
import { ConfirmModal } from '@/app/components/ui/confirm-modal';

type TrackerTab = 'sets' | 'history' | 'progress';

const TRACKER_TABS: { id: TrackerTab; label: string }[] = [
  { id: 'sets', label: 'Track set' },
  { id: 'history', label: 'History' },
  { id: 'progress', label: 'Progress' },
];

interface Props {
  exercise: Exercise;
  date: Date;
  onBack: () => void;
  canWrite?: boolean;
}

export function ExerciseTracker({
  exercise,
  date,
  onBack,
  canWrite = true
}: Props) {
  const { weightUnits, distanceUnits, workouts } = useWorkoutData();
  const { saveSet, updateSet, deleteSet } = useSetActions();
  const [activeTab, setActiveTab] = useState<TrackerTab>(
    canWrite ? 'sets' : 'history'
  );
  const [setDate, setSetDate] = useState(date);
  const [editingSet, setEditingSet] = useState<Workout | null>(null);
  const [deletingSet, setDeletingSet] = useState<Workout | null>(null);

  const measurementType = exercise.measurement_type?.name;
  const exerciseSets = workouts.filter(w => w.exercise === exercise.id);
  const todaySets = exerciseSets.filter(w => w.date === formatIsoDate(setDate));

  const lastSet: Workout | undefined = exerciseSets[0];
  const prefill = (): SetFields => ({
    weight: lastSet?.weight ?? null,
    weight_unit: lastSet?.weight_unit ?? weightUnits[0].id,
    reps: lastSet?.reps ?? null,
    distance: null,
    distance_unit: lastSet?.distance_unit ?? distanceUnits[0].id,
    time: null,
    comment: null,
  });
  const [currentSet, setCurrentSet] = useState(prefill);

  const handleSaveSet = () => {
    if (editingSet) {
      updateSet(editingSet, currentSet, measurementType);
      setEditingSet(null);
    } else {
      saveSet(exercise, currentSet, formatIsoDate(setDate));
    }
    setCurrentSet(prev => ({ ...prev, comment: null }));
  };

  const handleEditSet = (set: Workout) => {
    setEditingSet(set);
    setCurrentSet(set);
  };

  const handleCancelEdit = () => {
    setEditingSet(null);
    setCurrentSet(prefill());
  };

  const confirmDeleteSet = () => {
    if (!deletingSet) return;
    deleteSet(deletingSet);
    if (editingSet?.id === deletingSet.id) handleCancelEdit();
    setDeletingSet(null);
  };

  return (
    <div className="space-y-6">
      <ConfirmModal
        open={deletingSet !== null}
        onOpenChange={(open) => { if (!open) setDeletingSet(null); }}
        title="Delete this set?"
        description="This action cannot be undone."
        onConfirm={confirmDeleteSet}
      />
      <TrackerHeader exercise={exercise} onBack={onBack} />

      <div>
        <UnderlineTabs
          tabs={canWrite ? TRACKER_TABS : TRACKER_TABS.filter(tab => tab.id !== 'sets')}
          active={activeTab}
          onChange={setActiveTab}
        />

        <div className="pt-5">
          {activeTab === 'sets' && (
            <div className="space-y-5">
              <SetForm
                key={editingSet?.id ?? 'new'}
                set={currentSet}
                date={setDate}
                onDateChange={setSetDate}
                measurementType={measurementType}
                onUpdate={(updates) => setCurrentSet(prev => ({ ...prev, ...updates }))}
                onSave={handleSaveSet}
                onCancel={editingSet ? handleCancelEdit : undefined}
              />

              <TodaySetsList
                sets={todaySets}
                date={setDate}
                editingSetId={editingSet?.id}
                onEdit={handleEditSet}
                onDelete={setDeletingSet}
              />
            </div>
          )}
          {activeTab === 'history' && (
            <ExerciseHistory exerciseId={exercise.id} />
          )}
          {activeTab === 'progress' && (
            <ExerciseProgress exerciseId={exercise.id} measurementType={measurementType} />
          )}
        </div>
      </div>
    </div>
  );
}
