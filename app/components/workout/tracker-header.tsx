import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Exercise } from '@/app/lib/schema';
import { Button, Badge } from '../ui';
import { PageHeader } from '../ui/page-header';

interface Props {
  exercise: Exercise;
  onBack: () => void;
}

export function TrackerHeader({ exercise, onBack }: Props) {
  const measurementType = exercise.measurement_type?.name;

  return (
    <PageHeader
      title={exercise.name}
      subtitle={
        <div className="mt-0.5 flex gap-2">
          <Badge>{exercise.categories?.name}</Badge>
          {measurementType && <Badge variant="vivid">{measurementType}</Badge>}
        </div>
      }
      leading={
        <Button variant="ghost" size="icon" aria-label="Back" onClick={onBack}>
          <ArrowLeft size={22} />
        </Button>
      }
    />
  );
}
