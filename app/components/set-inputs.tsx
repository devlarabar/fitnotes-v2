import React, { useState, useRef } from 'react';
import { DistanceUnit, SetFields, WeightUnit } from '@/app/lib/schema';
import { formatIsoDate, parseIsoDate } from '@/app/lib/date';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { FormInput } from './ui/form-input';
import { FormSelect } from './ui/form-select';
import {
  SetField,
  setNumberInputClassName,
  setTimeBoxClassName,
  setTimePartClassName,
} from './set-field';
import { UnitToggle } from './unit-toggle';

interface Props {
  set: SetFields;
  date?: Date;
  onDateChange?: (date: Date) => void;
  measurementType?: string;
  onUpdate: (updates: Partial<SetFields>) => void;
}

interface UnitPickerProps {
  asToggle: boolean;
  units: (WeightUnit | DistanceUnit)[];
  value: number | null;
  onChange: (unitId: number) => void;
}

interface TimeInputProps {
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

function UnitPicker({ asToggle, units, value, onChange }: UnitPickerProps) {
  if (asToggle) {
    return <UnitToggle units={units} value={value} onChange={onChange} />;
  }
  return (
    <FormSelect
      label="Unit"
      options={units}
      value={value ?? units[0]?.id}
      onChange={e => onChange(parseInt(e.target.value))}
    />
  );
}

function TimeInput({ value, onChange, className }: TimeInputProps) {
  const parse = (v: string) => {
    const p = (v || '').split(':');
    return { h: p[0] || '', m: p[1] || '', s: p[2] || '' };
  };

  const [fields, setFields] = useState(() => parse(value));
  const minsRef = useRef<HTMLInputElement>(null);
  const secsRef = useRef<HTMLInputElement>(null);

  const emit = (h: string, m: string, s: string) => {
    if (!h && !m && !s) {
      onChange('');
      return;
    }
    onChange(`${(h || '0').padStart(2, '0')}:${m.padStart(2, '0')}:${s.padStart(2, '0')}`);
  };

  const handleChange = (field: 'h' | 'm' | 's', input: string) => {
    const digits = input.replace(/\D/g, '');
    const maxLen = 2;
    const val = digits.slice(0, maxLen);

    if ((field === 'm' || field === 's') && val.length === 2 && parseInt(val) > 59) {
      return;
    }

    const newFields = { ...fields, [field]: val };
    setFields(newFields);
    emit(newFields.h, newFields.m, newFields.s);

    if (field === 'h' && val.length === 1) minsRef.current?.focus();
    if (field === 'm' && val.length === 2) secsRef.current?.focus();
  };

  const handleBlur = () => {
    if (!fields.h && !fields.m && !fields.s) return;
    setFields(prev => ({
      h: prev.h ? prev.h.padStart(2, '0') : '00',
      m: prev.m ? prev.m.padStart(2, '0') : '00',
      s: prev.s ? prev.s.padStart(2, '0') : '00'
    }));
  };

  return (
    <SetField label="Time" className={className}>
      <span className={setTimeBoxClassName}>
        <input
          type="text"
          inputMode="numeric"
          aria-label="Hours"
          value={fields.h}
          placeholder="00"
          className={setTimePartClassName}
          onChange={e => handleChange('h', e.target.value)}
          onFocus={e => e.target.select()}
          onBlur={handleBlur}
        />
        <span className="text-2xl font-bold text-text-muted">:</span>
        <input
          ref={minsRef}
          type="text"
          inputMode="numeric"
          aria-label="Minutes"
          value={fields.m}
          placeholder="00"
          className={setTimePartClassName}
          onChange={e => handleChange('m', e.target.value)}
          onFocus={e => e.target.select()}
          onBlur={handleBlur}
        />
        <span className="text-2xl font-bold text-text-muted">:</span>
        <input
          ref={secsRef}
          type="text"
          inputMode="numeric"
          aria-label="Seconds"
          value={fields.s}
          placeholder="00"
          className={setTimePartClassName}
          onChange={e => handleChange('s', e.target.value)}
          onFocus={e => e.target.select()}
          onBlur={handleBlur}
        />
      </span>
    </SetField>
  );
}

export function SetInputs({
  set, date, onDateChange, measurementType, onUpdate
}: Props) {
  const { weightUnits, distanceUnits } = useWorkoutData();
  const type = measurementType?.toLowerCase() || '';
  const showDate = date && onDateChange;

  const dateCell = showDate ? (
    <FormInput
      label="Date"
      type="date"
      value={formatIsoDate(date)}
      onChange={(e) => onDateChange(parseIsoDate(e.target.value))}
      className="cursor-pointer"
    />
  ) : null;

  // Distance (with time)
  if (type === 'distance') {
    const unitPicker = (
      <UnitPicker
        asToggle={!showDate}
        units={distanceUnits}
        value={set.distance_unit}
        onChange={distance_unit => onUpdate({ distance_unit })}
      />
    );
    return (
      <>
        {dateCell}
        {showDate && unitPicker}
        <SetField label="Distance">
          <input
            type="number"
            step="0.1"
            inputMode="decimal"
            value={set.distance || ''}
            onChange={e => onUpdate({ distance: parseFloat(e.target.value) || 0 })}
            className={setNumberInputClassName}
          />
        </SetField>
        <TimeInput
          value={set.time || ''}
          onChange={time => onUpdate({ time })}
        />
        {!showDate && unitPicker}
      </>
    );
  }

  // Time Only
  if (type === 'time') {
    return (
      <>
        {dateCell}
        <TimeInput
          value={set.time || ''}
          onChange={time => onUpdate({ time })}
          className="col-span-2"
        />
      </>
    );
  }

  // Reps (with weight)
  const unitPicker = (
    <UnitPicker
      asToggle={!showDate}
      units={weightUnits}
      value={set.weight_unit}
      onChange={weight_unit => onUpdate({ weight_unit })}
    />
  );
  return (
    <>
      {dateCell}
      {showDate && unitPicker}
      <SetField label="Weight">
        <input
          type="number"
          inputMode="decimal"
          value={set.weight || ''}
          onChange={e => onUpdate({ weight: parseFloat(e.target.value) || 0 })}
          className={setNumberInputClassName}
        />
      </SetField>
      <SetField label="Reps">
        <input
          type="number"
          inputMode="numeric"
          value={set.reps || ''}
          onChange={e => onUpdate({ reps: parseInt(e.target.value) || 0 })}
          className={setNumberInputClassName}
        />
      </SetField>
      {!showDate && unitPicker}
    </>
  );
}
