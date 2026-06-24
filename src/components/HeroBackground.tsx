'use client';

import { useEffect, useRef } from 'react';

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    // --- SMART CONFIGURATION ---
    // Check if it is a phone (less than 768px wide)
    const isMobile = window.innerWidth < 768;

    // Mobile: 35 dots (Clean). Desktop: 100 dots (Rich).
    const PARTICLE_COUNT = isMobile ? 45 : 100; 
    
    // Mobile: Shorter connections. Desktop: Long connections.
    const CONNECT_DISTANCE = isMobile ? 100 : 170; 
    
    const MOVE_SPEED = 0.4; 

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      x: number; y: number; vx: number; vy: number; 
      size: number; baseSize: number; angle: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * MOVE_SPEED;
        this.vy = (Math.random() - 0.5) * MOVE_SPEED;
        this.baseSize = Math.random() * 2.5 + 1.5; 
        this.size = this.baseSize;
        this.angle = Math.random() * Math.PI * 2; 
      }

      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
        this.angle += 0.05;
        this.size = this.baseSize + Math.sin(this.angle) * 0.5;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#60a5fa'; 
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
    };

    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.update(); p.draw();
        for (let j = i; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < CONNECT_DISTANCE) {
            ctx.beginPath();
            const opacity = 1 - (dist / CONNECT_DISTANCE); 
            ctx.strokeStyle = `rgba(96, 165, 250, ${opacity * 0.5})`; 
            ctx.lineWidth = 1.2; 
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#0f172a]"> 
      {/* Increased shadow to 50% opacity to help text readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-50 pointer-events-none" />
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}