import React, { useEffect, useState } from 'react';
import { useMotionValue, motion, useSpring } from 'framer-motion';

const Cursor = () => {

  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { damping: 30, stiffness: 400 });
  const y = useSpring(mouseY, { damping: 30, stiffness: 400 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      mouseX.set(e.clientX);

      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', updateMousePosition);

    const handleHover = () => setIsHovering(true);
    const handleLeave = () => setIsHovering(false);

    const elements = document.querySelectorAll('.magnetic, .glow-button, .outline-button, .tilt-card');
    elements.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      elements.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className="cursor-follower"
        style={{
          left: x,
          top: y,
          scale: isHovering ? 2 : 1,
          opacity: isHovering ? 0.8 : 1,
        }}
      />
      <motion.div
        className="cursor-dot"
        style={{
          left: mouseX,
          top: mouseY,
          scale: isHovering ? 1.5 : 1,
        }}
      >
        <motion.div
          className="cursor-dot-inner"
          style={{
            left: x,
            top: y,
          }}
        />
      </motion.div>
    </>
  );
};

export default Cursor;

