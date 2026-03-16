import React, { useEffect, useRef, useCallback } from 'react';

const ParticleHero = () => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const particlesArray = useRef([]);
  const mouse = useRef({ x: 0, y: 0 });

  const particlesNumber = 80;
  const maxParticleDist = 120;

  class Particle {
    constructor() {
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
      this.size = Math.random() * 3 + 1;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      this.color = `hsl(${Math.random() * 60 + 120}, 100%, 50%)`;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.size > 0.2) this.size -= 0.01;

      // Magnetic effect from mouse
      const dx = mouse.current.x - this.x;
      const dy = mouse.current.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < maxParticleDist) {
        const force = (maxParticleDist - distance) / maxParticleDist;
        this.x += (dx / distance) * force;
        this.y += (dy / distance) * force;
      }
    }
    draw() {
      const ctx = ctxRef.current;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const initParticles = useCallback(() => {
    particlesArray.current = [];
    for (let i = 0; i < particlesNumber; i++) {
      particlesArray.current.push(new Particle());
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const animateParticles = useCallback(() => {
    const ctx = ctxRef.current;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    particlesArray.current.forEach((particle) => {
      particle.update();
      particle.draw();
    });
    requestAnimationFrame(animateParticles);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctxRef.current = canvas.getContext('2d');

    initParticles();
    animateParticles();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [initParticles, animateParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      id="particles-canvas"
    />
  );
};

export default ParticleHero;

