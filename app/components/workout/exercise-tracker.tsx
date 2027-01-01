import React, { useState } from 'react';
import { Exercise, SetFields, Workout } from '@/app/lib/schema';
import { Card } from '@/app/components/ui';
import { TrackerHeader } from './tracker-header';
import { SetForm } from './set-form';
import { TodaySetsList } from './today-sets-list';
import { ExerciseHistory } from './exercise-history';
import { ExerciseProgress } from './exercise-progress';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { useSetActions } from '@/app/hooks/use-set-actions';
import { formatIsoDate } from '@/app/lib/date';
import { ConfirmModal } from '@/app/components/ui/confirm-modal';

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
  const [activeTab, setActiveTab] = useState<'sets' | 'history' | 'progress'>(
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

      <Card className="p-0 overflow-hidden">
        <div className="flex border-b border-border-primary">
          {canWrite && (
            <button
              onClick={() => setActiveTab('sets')}
              className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'sets'
                ? 'text-accent-secondary border-b-2 border-accent-primary'
                : 'text-text-dim hover:text-text-secondary hover:cursor-pointer'
                }`}
            >
              Track Set
            </button>
          )}
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'history'
              ? 'text-accent-secondary border-b-2 border-accent-primary'
              : 'text-text-dim hover:text-text-secondary hover:cursor-pointer'
              }`}
          >
            History
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'progress'
              ? 'text-accent-secondary border-b-2 border-accent-primary'
              : 'text-text-dim hover:text-text-secondary hover:cursor-pointer'
              }`}
          >
            Progress
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'sets' && (
            <div className="space-y-6">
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
      </Card>
    </div>
  );
}
