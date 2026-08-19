import React, { useEffect, useState } from 'react';

export default function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animId;
    const updatePosition = () => {
      // Smooth lerp interpolation for natural trailing inertia
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;
      setPos({ x: currentX, y: currentY });
      animId = requestAnimationFrame(updatePosition);
    };

    animId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* 1. Large Ambient Blue/Cyan Radial Light Spotlight Following Cursor */}
      <div
        className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(550px circle at ${pos.x}px ${pos.y}px, rgba(79, 70, 229, 0.16), rgba(6, 182, 212, 0.12), transparent 70%)`,
        }}
      />

      {/* 2. Interactive Glowing Blue Cursor Ring Follower */}
      <div
        className="fixed pointer-events-none z-50 w-8 h-8 rounded-full border-2 border-indigo-500/60 bg-cyan-400/20 backdrop-blur-[1px] shadow-[0_0_15px_rgba(6,182,212,0.5)] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out hidden sm:block"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      />
    </>
  );
}
