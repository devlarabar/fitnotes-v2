import React from 'react';
import { Button } from '../ui';
import { Textarea } from '../ui/form/textarea';
import { SetInputs } from '../set-inputs';
import { SetFields } from '@/app/lib/schema';
import { cn } from '@/app/lib/utils';

interface Props {
  set: SetFields;
  date?: Date;
  onDateChange?: (date: Date) => void;
  measurementType?: string;
  onUpdate: (updates: Partial<SetFields>) => void;
  onSave: () => void;
  onCancel?: () => void;
}

export function SetForm({
  set,
  date,
  onDateChange,
  measurementType,
  onUpdate,
  onSave,
  onCancel
}: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
          <SetInputs
            set={set}
            date={date}
            onDateChange={onDateChange}
            measurementType={measurementType}
            onUpdate={onUpdate}
          />
        </div>
        
        <Textarea
          placeholder="Add a note (optional)"
          value={set.comment || ''}
          onChange={(e) => onUpdate({ comment: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {onCancel && (
          <Button variant="secondary" size="lg" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button
          size="lg"
          onClick={onSave}
          className={cn({ 'col-span-2': !onCancel })}
        >
          {onCancel ? 'Update' : 'Save set'}
        </Button>
      </div>
    </div>
  );
}
