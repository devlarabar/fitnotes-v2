import React from 'react';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { useCategoryColors } from '@/app/hooks/use-category-colors';
import { cn } from './ui';

interface Props {
  categoryIds: Set<number>;
}

export function CalendarLegend({ categoryIds }: Props) {
  const { categories } = useWorkoutData();
  const colors = useCategoryColors();
  const shown = categories
    .filter(category => categoryIds.has(category.id))
    .sort((first, second) => first.name.localeCompare(second.name));

  if (shown.length === 0) return null;

  return (
    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 pt-2">
      {shown.map(category => (
        <li key={category.id} className="flex items-center gap-1.5 text-sm text-text-muted">
          <span className={cn('h-2 w-2 rounded-full', colors.get(category.id))} />
          {category.name}
        </li>
      ))}
    </ul>
  );
}
