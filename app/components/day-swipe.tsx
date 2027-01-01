'use client';

import React, { useState } from 'react';
import { motion, PanInfo } from 'motion/react';

const SWIPE_OFFSET_PX = 60;
const SWIPE_VELOCITY_PX_PER_S = 400;
const SLIDE_IN_OFFSET_PX = 48;

interface Props {
  date: string;
  onShiftDay: (days: number) => void;
  children: React.ReactNode;
}

interface ShownDay {
  date: string;
  direction: number;
}

export function DaySwipe({ date, onShiftDay, children }: Props) {
  const [shown, setShown] = useState<ShownDay>({ date, direction: 0 });
  if (shown.date !== date) {
    setShown({ date, direction: date > shown.date ? 1 : -1 });
  }

  const handleDragEnd = (_event: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) < SWIPE_OFFSET_PX
      && Math.abs(info.velocity.x) < SWIPE_VELOCITY_PX_PER_S) return;
    onShiftDay(info.offset.x < 0 ? 1 : -1);
  };

  return (
    <motion.div
      key={date}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.2}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ x: shown.direction * SLIDE_IN_OFFSET_PX, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
    >
      {children}
    </motion.div>
  );
}
