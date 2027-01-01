import React, { useState } from 'react';
import { Search, X, ArrowLeft, Dumbbell } from 'lucide-react';
import { Exercise, Category } from '@/app/lib/schema';
import { Button, cn } from './ui';
import { ListRow } from './ui/list-row';
import { PageHeader } from './ui/page-header';
import { fieldSurfaceClassName } from './ui/field-styles';

interface Props {
  exercises: Exercise[];
  category: Category;
  onSelect: (exercise: Exercise) => void;
  onBack: () => void;
  onClose: () => void;
}

export function ExerciseSelector({ exercises, category, onSelect, onBack, onClose }: Props) {
  const [search, setSearch] = useState('');

  const filteredExercises = exercises
    .filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = e.category === category.id;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-4">
      <PageHeader
        title={category.name}
        subtitle={
          <p className="text-sm text-text-muted">
            {filteredExercises.length} exercises
          </p>
        }
        leading={
          <Button variant="ghost" size="icon" aria-label="Back" onClick={onBack}>
            <ArrowLeft size={22} />
          </Button>
        }
        trailing={
          <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}>
            <X size={22} />
          </Button>
        }
      />

      <label className={cn(fieldSurfaceClassName, 'flex h-12 items-center gap-3 px-4')}>
        <Search size={20} className="shrink-0 text-text-muted" />
        <input
          type="text"
          aria-label="Search exercises"
          placeholder="Search exercises"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-text-muted"
        />
      </label>

      <div>
        {filteredExercises.map(exercise => (
          <ListRow
            key={exercise.id}
            icon={<Dumbbell size={18} />}
            label={exercise.name}
            onClick={() => onSelect(exercise)}
          />
        ))}
        {filteredExercises.length === 0 && (
          <p className="py-16 text-center text-text-muted">
            No exercises found matching &quot;{search}&quot;
          </p>
        )}
      </div>
    </div>
  );
}
