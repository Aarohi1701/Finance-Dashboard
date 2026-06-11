import React, { useState, useEffect, useRef } from 'react';

export default function AnimatedCounter({ value, prefix = '', suffix = '', decimals = 2 }) {
  const [displayValue, setDisplayValue] = useState(value);
  const animationRef = useRef(null);
  const startValueRef = useRef(value);
  const endValueRef = useRef(value);
  const startTimeRef = useRef(null);
  const duration = 1000; // 1 second animation

  useEffect(() => {
    startValueRef.current = displayValue;
    endValueRef.current = value;
    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);

      // Easing function: cubic ease-out
      const easeOutCubic = 1 - Math.pow(1 - percentage, 3);
      const current = startValueRef.current + (endValueRef.current - startValueRef.current) * easeOutCubic;

      setDisplayValue(current);

      if (percentage < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [value]);

  const formatNumber = (num) => {
    return num.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  };

  return (
    <span>
      {prefix}
      {formatNumber(displayValue)}
      {suffix}
    </span>
  );
}
