'use client';

import { Slot } from '@radix-ui/react-slot';
import { HTMLMotionProps, motion } from 'framer-motion';
import React from 'react';

interface SkewMotionProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  asChild?: boolean;
}

const MotionSlot = motion.create(Slot);
const MotionDiv = motion.div;

const SkewMotion: React.FC<SkewMotionProps> = ({
  children,
  duration = 0.5,
  delay = 0,
  asChild = false,
  ...motionProps
}) => {
  const Comp = asChild ? MotionSlot : MotionDiv;

  return (
    <Comp
      initial={{ skewX: 7, opacity: 0, y: 20 }}
      animate={{ skewX: 0, opacity: 1, y: 0 }}
      transition={{ duration, delay }}
      {...motionProps}
    >
      {children}
    </Comp>
  );
};

export default SkewMotion;
