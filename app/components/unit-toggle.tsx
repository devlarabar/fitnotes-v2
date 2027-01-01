import React from 'react';
import { DistanceUnit, WeightUnit } from '@/app/lib/schema';
import { cn } from '@/app/lib/utils';

interface Props {
  units: (WeightUnit | DistanceUnit)[];
  value: number | null;
  onChange: (unitId: number) => void;
}

export function UnitToggle({ units, value, onChange }: Props) {
  const selectedId = value ?? units[0]?.id;

  return (
    <div
      role="radiogroup"
      aria-label="Unit"
      className="col-span-2 flex gap-1 rounded-xl bg-bg-secondary p-1"
    >
      {units.map(unit => (
        <button
          key={unit.id}
          type="button"
          role="radio"
          aria-checked={unit.id === selectedId}
          onClick={() => onChange(unit.id)}
          className={cn(
            `h-11 flex-1 rounded-lg text-base font-semibold cursor-pointer
            transition-colors touch-manipulation`,
            {
              'bg-bg-primary text-accent-primary shadow-sm dark:bg-accent-soft':
                unit.id === selectedId,
              'text-text-muted hover:text-text-primary': unit.id !== selectedId,
            }
          )}
        >
          {unit.name}
        </button>
      ))}
    </div>
  );
}
