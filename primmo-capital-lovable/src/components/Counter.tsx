import React, { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring, motion } from 'motion/react';

interface CounterProps {
  value: string;
  className?: string;
}

const Counter: React.FC<CounterProps> = ({ value, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Extract number and prefix/suffix
  const numericPart = value.replace(/[^0-9]/g, '');
  const prefix = value.match(/^[^+0-9]*/)?.[0] || '';
  const suffix = value.match(/[^+0-9]*$/)?.[0] || '';
  const hasPlus = value.includes('+');
  
  const targetValue = parseInt(numericPart, 10);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      motionValue.set(targetValue);
    }
  }, [isInView, targetValue, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      const rounded = Math.floor(latest);
      // Format with spaces for thousands
      const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      setDisplayValue(formatted);
    });
  }, [springValue]);

  return (
    <span ref={ref} className={className}>
      {hasPlus && '+'}
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export default Counter;
