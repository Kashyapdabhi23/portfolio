import React, { useEffect, useRef } from 'react';

export default function CursorSpotlight() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let mouse = { x: -100, y: -100, isMoving: false };
    let lastMouse = { x: -100, y: -100 };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Class for Glowing Smoke Puff Effect
    class SmokeParticle {
      constructor(x, y) {
        this.x = x + (Math.random() - 0.5) * 8;
        this.y = y + (Math.random() - 0.5) * 8;
        // Smoke rises gently upwards and spreads outwards
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = -Math.random() * 1.5 - 0.4;
        this.size = Math.random() * 12 + 8;
        this.maxSize = this.size + Math.random() * 25 + 15;
        this.alpha = 0.55;
        this.fadeRate = Math.random() * 0.012 + 0.008;
        
        // Color Palette (Indigo, Royal Cyan, Glowing Violet)
        const colors = [
          { r: 79, g: 70, b: 229 },   // Indigo
          { r: 6, g: 182, b: 212 },   // Cyan
          { r: 139, g: 92, b: 246 },  // Violet
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.size += 0.4; // Smoke expands as it rises
        this.alpha -= this.fadeRate; // Fades out smoothly
      }

      draw(ctx) {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.beginPath();
        
        // Soft Radial Gradient Puff
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size
        );
        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha})`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Calculate distance moved
      const dx = mouse.x - lastMouse.x;
      const dy = mouse.y - lastMouse.y;
      const dist = Math.hypot(dx, dy);

      // Spawn 2-4 smoke puffs on movement
      if (dist > 3) {
        const count = Math.min(Math.floor(dist / 4), 4);
        for (let i = 0; i < count; i++) {
          particles.push(new SmokeParticle(mouse.x, mouse.y));
        }
        lastMouse.x = mouse.x;
        lastMouse.y = mouse.y;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient Mouse Light Spotlight Background Glow
      if (mouse.x > 0 && mouse.y > 0) {
        const ambientGlow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, 450
        );
        ambientGlow.addColorStop(0, 'rgba(79, 70, 229, 0.12)');
        ambientGlow.addColorStop(0.5, 'rgba(6, 182, 212, 0.08)');
        ambientGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = ambientGlow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Update & Draw Smoke Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);

        if (p.alpha <= 0 || p.size >= p.maxSize) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
    />
  );
}
