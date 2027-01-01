import React, { useState, useRef } from 'react';
import { DistanceUnit, SetFields, WeightUnit } from '@/app/lib/schema';
import { formatIsoDate, parseIsoDate } from '@/app/lib/date';
import { cn } from '@/app/lib/utils';
import { useWorkoutData } from '@/app/contexts/workout-data-context';
import { SetField, setFieldControlClassName } from './set-field';
import { Calendar, Dumbbell, LucideIcon, Ruler } from 'lucide-react';

interface Props {
  set: SetFields;
  date?: Date;
  onDateChange?: (date: Date) => void;
  measurementType?: string;
  onUpdate: (updates: Partial<SetFields>) => void;
}

interface UnitSelectProps {
  icon: LucideIcon;
  units: (WeightUnit | DistanceUnit)[];
  value: number | null;
  onChange: (unitId: number) => void;
}

interface TimeInputProps {
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

const numberClassName = cn(setFieldControlClassName, 'text-center');
const timePartClassName = cn(setFieldControlClassName, 'w-8 flex-none text-center');

function UnitSelect({ icon, units, value, onChange }: UnitSelectProps) {
  return (
    <SetField label="Unit" icon={icon}>
      <select
        value={value ?? units[0]?.id}
        onChange={e => onChange(parseInt(e.target.value))}
        className={cn(setFieldControlClassName, 'cursor-pointer')}
      >
        {units.map(unit => (
          <option key={unit.id} value={unit.id}>
            {unit.name}
          </option>
        ))}
      </select>
    </SetField>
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
      <span className="flex flex-1 items-center justify-center gap-1">
        <input
          type="text"
          inputMode="numeric"
          value={fields.h}
          placeholder="HH"
          className={timePartClassName}
          onChange={e => handleChange('h', e.target.value)}
          onFocus={e => e.target.select()}
          onBlur={handleBlur}
        />
        <span className="text-text-subtle font-bold">:</span>
        <input
          ref={minsRef}
          type="text"
          inputMode="numeric"
          value={fields.m}
          placeholder="MM"
          className={timePartClassName}
          onChange={e => handleChange('m', e.target.value)}
          onFocus={e => e.target.select()}
          onBlur={handleBlur}
        />
        <span className="text-text-subtle font-bold">:</span>
        <input
          ref={secsRef}
          type="text"
          inputMode="numeric"
          value={fields.s}
          placeholder="SS"
          className={timePartClassName}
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

  const dateCell = date && onDateChange ? (
    <SetField label="Date" icon={Calendar}>
      <input
        type="date"
        value={formatIsoDate(date)}
        onChange={(e) => onDateChange(parseIsoDate(e.target.value))}
        className={cn(setFieldControlClassName, 'cursor-pointer')}
      />
    </SetField>
  ) : null;

  // Distance (with time)
  if (type === 'distance') {
    return (
      <>
        {dateCell}
        <UnitSelect
          icon={Ruler}
          units={distanceUnits}
          value={set.distance_unit}
          onChange={distance_unit => onUpdate({ distance_unit })}
        />
        <SetField label="Distance">
          <input
            type="number"
            step="0.1"
            value={set.distance || ''}
            onChange={e => onUpdate({ distance: parseFloat(e.target.value) || 0 })}
            className={numberClassName}
          />
        </SetField>
        <TimeInput
          value={set.time || ''}
          onChange={time => onUpdate({ time })}
        />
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
  return (
    <>
      {dateCell}
      <UnitSelect
        icon={Dumbbell}
        units={weightUnits}
        value={set.weight_unit}
        onChange={weight_unit => onUpdate({ weight_unit })}
      />
      <SetField label="Weight">
        <input
          type="number"
          inputMode="decimal"
          value={set.weight || ''}
          onChange={e => onUpdate({ weight: parseFloat(e.target.value) || 0 })}
          className={numberClassName}
        />
      </SetField>
      <SetField label="Reps">
        <input
          type="number"
          inputMode="numeric"
          value={set.reps || ''}
          onChange={e => onUpdate({ reps: parseInt(e.target.value) || 0 })}
          className={numberClassName}
        />
      </SetField>
    </>
  );
}
