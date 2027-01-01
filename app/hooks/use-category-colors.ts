import { useWorkoutData } from '@/app/contexts/workout-data-context';

const CATEGORY_COLOR_CLASSES = [
  'bg-category-1',
  'bg-category-2',
  'bg-category-3',
  'bg-category-4',
  'bg-category-5',
  'bg-category-6',
  'bg-category-7',
  'bg-category-8',
];

export function useCategoryColors(): Map<number, string> {
  const { categories } = useWorkoutData();
  return new Map(
    [...categories]
      .sort((first, second) => first.id - second.id)
      .map((category, index) => [
        category.id,
        CATEGORY_COLOR_CLASSES[index % CATEGORY_COLOR_CLASSES.length],
      ])
  );
}
