import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState('default');
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring configuration for smooth premium trailing effect
  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorSpringX = useSpring(cursorX, springConfig);
  const cursorSpringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      // Offset by half of cursor width (12px) to center it on cursor
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
    };

    window.addEventListener('mousemove', moveCursor);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // Detect buttons, anchors, inputs or items styled as cards/interactive
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.glow-card') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="hidden md:block fixed top-0 left-0 w-6 h-6 rounded-full border pointer-events-none z-[9999] mix-blend-screen"
      style={{
        x: cursorSpringX,
        y: cursorSpringY,
        backgroundColor: cursorType === 'pointer' ? 'rgba(34, 211, 238, 0.12)' : 'transparent',
        borderColor: cursorType === 'pointer' ? '#22D3EE' : 'rgba(255, 255, 255, 0.35)',
        boxShadow: cursorType === 'pointer' ? '0 0 15px rgba(34, 211, 238, 0.4)' : 'none',
        scale: cursorType === 'pointer' ? 1.5 : 1,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
    />
  );
}
