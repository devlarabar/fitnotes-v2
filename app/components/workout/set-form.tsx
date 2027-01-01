import React from 'react';
import { Save, X } from 'lucide-react';
import { Button } from '../ui';
import { Textarea } from '../ui/form/textarea';
import { SetInputs } from '../set-inputs';
import { SetFields } from '@/app/lib/schema';
import { cn } from '@/app/lib/utils';

interface Props {
  set: SetFields;
  date: Date;
  onDateChange: (date: Date) => void;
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
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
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
          className="bg-bg-tertiary border-border-primary text-text-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {onCancel && (
          <Button variant="ghost" size="lg" onClick={onCancel}>
            <X size={18} />
            Cancel
          </Button>
        )}
        <Button
          variant="accent"
          size="lg"
          onClick={onSave}
          className={cn({ 'col-span-2': !onCancel })}
        >
          <Save size={18} />
          {onCancel ? 'Update Set' : 'Save Set'}
        </Button>
      </div>
    </div>
  );
}
