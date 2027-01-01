import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { Exercise } from '@/app/lib/schema';
import { SectionHeader } from './ui';
import { FormSelect } from './ui/form-select';
import { UnderlineTabs } from './ui/underline-tabs';
import { CenteredSpinner } from './ui/spinner';
import { ExerciseProgress } from './workout/exercise-progress';
import { Analytics } from './workout/analytics';

type ProgressTab = 'progress' | 'analytics';

const PROGRESS_TABS: { id: ProgressTab; label: string }[] = [
  { id: 'progress', label: 'Progress' },
  { id: 'analytics', label: 'Analytics' },
];

export function ProgressPage() {
  const { categories, exercises, loading } = useWorkoutData();
  const [activeTab, setActiveTab] = useState<ProgressTab>('progress');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    null
  );
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(
    null
  );

  const filteredExercises = selectedCategory
    ? exercises.filter(e => e.category === selectedCategory)
    : [];

  const handleCategoryChange = (categoryId: number) => {
    setSelectedCategory(categoryId);
    setSelectedExercise(null);
  };

  const handleExerciseChange = (exerciseId: number) => {
    const exercise = exercises.find(e => e.id === exerciseId);
    setSelectedExercise(exercise || null);
  };

  if (loading) {
    return <CenteredSpinner size="lg" />;
  }

  return (
    <div>
      <SectionHeader
        title="Progress"
        subtitle="Track your improvements over time"
      />

      <UnderlineTabs
        tabs={PROGRESS_TABS}
        active={activeTab}
        onChange={setActiveTab}
      />

      <div className="pt-5">
        {activeTab === 'progress' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <FormSelect
                label="Category"
                placeholder="Select a category"
                options={categories}
                value={selectedCategory || ''}
                onChange={(e) => handleCategoryChange(Number(e.target.value))}
              />
              <FormSelect
                label="Exercise"
                placeholder="Select an exercise"
                options={filteredExercises}
                value={selectedExercise?.id || ''}
                onChange={(e) => handleExerciseChange(Number(e.target.value))}
                disabled={!selectedCategory}
              />
            </div>

            {selectedExercise ? (
              <ExerciseProgress
                exerciseId={selectedExercise.id}
                measurementType={selectedExercise.measurement_type?.name}
              />
            ) : (
              <div className="py-16 text-center text-text-muted">
                <TrendingUp size={40} className="mx-auto mb-3" />
                Select a category and exercise to view progress
              </div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && <Analytics />}
      </div>
    </div>
  );
}
