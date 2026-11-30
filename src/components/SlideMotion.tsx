import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SlideRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'slide-up' | 'scale-fade';
}

export const SlideReveal: React.FC<SlideRevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'slide-up',
}) => {
  const initial =
    variant === 'scale-fade'
      ? { opacity: 0, y: 16, scale: 0.955 }
      : { opacity: 0, y: 22, scale: 0.985 };

  return (
    <motion.div
      initial={initial}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.38,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SlideSwapPanelProps {
  panelKey: string | number;
  children: React.ReactNode;
  className?: string;
}

export const SlideSwapPanel: React.FC<SlideSwapPanelProps> = ({
  panelKey,
  children,
  className = '',
}) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={panelKey}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.985 }}
        transition={{
          duration: 0.22,
          ease: EASE_OUT_EXPO,
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
