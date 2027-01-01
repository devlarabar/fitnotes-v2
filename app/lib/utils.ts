import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging tailwind classes with clsx logic
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Mock delay for simulating API calls
 */
export const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export function groupBy<Item, Key>(
  items: Item[],
  keyOf: (item: Item) => Key
): Map<Key, Item[]> {
  const groups = new Map<Key, Item[]>();
  for (const item of items) {
    const group = groups.get(keyOf(item));
    if (group) group.push(item);
    else groups.set(keyOf(item), [item]);
  }
  return groups;
}

/**
 * Formats weights to 1 decimal place if needed
 */
export const formatWeight = (w: number) => Number.isInteger(w) ? w.toString() : w.toFixed(1);
