import { supabase } from '@/app/lib/supabase';
import { formatIsoDate } from '@/app/lib/date';

// PostgREST caps each response at max_rows (supabase/config.toml)
const PAGE_SIZE = 1000;

const SHARED_TABLES = [
  'categories',
  'weight_units',
  'distance_units',
  'measurement_types',
  'exercises',
  'settings',
] as const;

interface RowFilter {
  column: string;
  value: number;
}

type Row = Record<string, unknown>;

async function fetchAllRows(table: string, filter?: RowFilter): Promise<Row[]> {
  const rows: Row[] = [];
  for (let page = 0; ; page++) {
    let query = supabase.from(table).select('*');
    if (filter) query = query.eq(filter.column, filter.value);
    const { data, error } = await query
      .order('id')
      .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);

    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
}

async function fetchUserData(userId: number) {
  const [users, workouts, comments, asTrainer, asTrainee, trainerDayAccess] =
    await Promise.all([
      fetchAllRows('users', { column: 'id', value: userId }),
      fetchAllRows('workouts', { column: 'user_id', value: userId }),
      fetchAllRows('comments', { column: 'user_id', value: userId }),
      fetchAllRows('trainer_relationships', {
        column: 'trainer_id',
        value: userId,
      }),
      fetchAllRows('trainer_relationships', {
        column: 'trainee_id',
        value: userId,
      }),
      fetchAllRows('trainer_day_access', {
        column: 'trainee_id',
        value: userId,
      }),
    ]);

  return {
    users,
    workouts,
    comments,
    trainer_relationships: [...asTrainer, ...asTrainee],
    trainer_day_access: trainerDayAccess,
  };
}

export async function downloadUserDataExport(userId: number) {
  const [sharedRows, userData] = await Promise.all([
    Promise.all(SHARED_TABLES.map((table) => fetchAllRows(table))),
    fetchUserData(userId),
  ]);
  const sharedData = Object.fromEntries(
    SHARED_TABLES.map((table, index) => [table, sharedRows[index]])
  );
  const exportData = {
    exported_at: new Date().toISOString(),
    ...sharedData,
    ...userData,
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `fitnotes-export-${formatIsoDate(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
