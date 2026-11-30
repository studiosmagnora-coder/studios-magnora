import React, { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'button' | 'link' | 'portfolio' | 'native';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  color: string;
}

const PARTICLE_COLORS = [
  'rgba(196, 169, 232, ', // Soft Lilac #C4A9E8
  'rgba(101, 84, 164, ',  // Royal Lavender #6554A4
  'rgba(245, 243, 250, ', // Lavender Mist #F5F3FA
];

const MAX_PARTICLES = 24;

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);

  const glowRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const widthQuery = window.matchMedia('(min-width: 768px)');

    const evaluateSupport = () => {
      const hasTouchOnly =
        !pointerQuery.matches || !widthQuery.matches || motionQuery.matches;
      setEnabled(!hasTouchOnly);
    };

    evaluateSupport();

    pointerQuery.addEventListener('change', evaluateSupport);
    motionQuery.addEventListener('change', evaluateSupport);
    widthQuery.addEventListener('change', evaluateSupport);

    const disableOnTouch = () => {
      setEnabled(false);
    };
    window.addEventListener('touchstart', disableOnTouch, { passive: true, once: true });

    return () => {
      pointerQuery.removeEventListener('change', evaluateSupport);
      motionQuery.removeEventListener('change', evaluateSupport);
      widthQuery.removeEventListener('change', evaluateSupport);
      window.removeEventListener('touchstart', disableOnTouch);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    const orbEl = orbRef.current;
    const followerEl = followerRef.current;
    const glowEl = glowRef.current;
    const canvasEl = canvasRef.current;
    if (!orbEl || !followerEl || !glowEl || !canvasEl) return;

    const ctx = canvasEl.getContext('2d', { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvasEl.width = Math.floor(viewW * dpr);
      canvasEl.height = Math.floor(viewH * dpr);
      canvasEl.style.width = `${viewW}px`;
      canvasEl.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Position state
    const target = { x: viewW / 2, y: viewH / 2 };
    const orb = { x: viewW / 2, y: viewH / 2 };
    const follower = { x: viewW / 2, y: viewH / 2 };
    const glow = { x: viewW / 2, y: viewH / 2 };
    const lastSpawn = { x: viewW / 2, y: viewH / 2 };

    let hasPointer = false;
    let isPressed = false;
    let variant: CursorVariant = 'default';
    let activeCard: HTMLElement | null = null;
    let rafId: number | null = null;
    let lastFrameTime = performance.now();

    const particles: Particle[] = [];

    const setVariant = (next: CursorVariant) => {
      if (variant === next) return;
      variant = next;
      orbEl.dataset.state = next;
      followerEl.dataset.state = next;
    };

    const releaseCardMagnet = () => {
      if (activeCard) {
        activeCard.style.transform = '';
        activeCard = null;
      }
    };

    const detectTargetState = (el: EventTarget | null) => {
      if (!(el instanceof Element)) {
        releaseCardMagnet();
        setVariant('default');
        return;
      }

      if (
        el.closest(
          'input, textarea, select, option, [contenteditable="true"], [data-native-cursor="true"]'
        )
      ) {
        releaseCardMagnet();
        setVariant('native');
        return;
      }

      const portfolioCard = el.closest<HTMLElement>('[data-cursor-magnetic="portfolio"]');
      if (portfolioCard) {
        if (activeCard && activeCard !== portfolioCard) {
          activeCard.style.transform = '';
        }
        activeCard = portfolioCard;
        if (el.closest('a[href]')) {
          setVariant('link');
        } else if (el.closest('button, [role="button"]')) {
          setVariant('button');
        } else {
          setVariant('portfolio');
        }
        return;
      }

      releaseCardMagnet();

      if (el.closest('button, [role="button"]')) {
        setVariant('button');
        return;
      }

      if (el.closest('a[href]')) {
        setVariant('link');
        return;
      }

      setVariant('default');
    };

    const spawnParticle = (x: number, y: number) => {
      if (variant === 'native') return;
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.15 + Math.random() * 0.35;
      const color =
        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
      particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.12,
        radius: 1.6 + Math.random() * 2.2,
        life: 0,
        maxLife: 420 + Math.random() * 180,
        color,
      });
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(now - lastFrameTime, 48);
      lastFrameTime = now;
      const dtScale = dt / 16.667;

      // Smooth frame-rate independent lerp factors
      const orbEase = 1 - Math.pow(1 - 0.36, dtScale);
      const followerEase = 1 - Math.pow(1 - 0.14, dtScale);
      const glowEase = 1 - Math.pow(1 - 0.085, dtScale);

      orb.x += (target.x - orb.x) * orbEase;
      orb.y += (target.y - orb.y) * orbEase;

      follower.x += (target.x - follower.x) * followerEase;
      follower.y += (target.y - follower.y) * followerEase;

      glow.x += (target.x - glow.x) * glowEase;
      glow.y += (target.y - glow.y) * glowEase;

      const pressScale = isPressed ? 0.84 : 1;

      orbEl.style.transform = `translate3d(${orb.x}px, ${orb.y}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      followerEl.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0) translate(-50%, -50%) scale(${
        isPressed ? 0.9 : 1
      })`;
      glowEl.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0) translate(-50%, -50%)`;

      // Subtle magnetic interaction on hovered portfolio card
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rawDx = (target.x - cx) * 0.025;
        const rawDy = (target.y - cy) * 0.025;
        const clampedX = Math.max(-6, Math.min(6, rawDx));
        const clampedY = Math.max(-6, Math.min(6, rawDy));
        activeCard.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
      }

      // Draw & update subtle particle trail
      ctx.clearRect(0, 0, viewW, viewH);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;
        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * (1 - progress) * 0.55;
        const r = p.radius * (1 - progress * 0.45);

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${alpha.toFixed(3)})`;
        ctx.fill();
      }

      const settled =
        Math.abs(target.x - follower.x) < 0.12 &&
        Math.abs(target.y - follower.y) < 0.12 &&
        Math.abs(target.x - glow.x) < 0.25 &&
        Math.abs(target.y - glow.y) < 0.25 &&
        particles.length === 0;

      if (!settled) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    };

    const ensureAnimating = () => {
      if (rafId === null) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!hasPointer) {
        hasPointer = true;
        orb.x = e.clientX;
        orb.y = e.clientY;
        follower.x = e.clientX;
        follower.y = e.clientY;
        glow.x = e.clientX;
        glow.y = e.clientY;
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;

        document.documentElement.classList.add('has-custom-cursor');
        orbEl.style.opacity = '1';
        followerEl.style.opacity = '1';
        glowEl.style.opacity = '1';
      }

      detectTargetState(e.target);

      const dx = e.clientX - lastSpawn.x;
      const dy = e.clientY - lastSpawn.y;
      if (dx * dx + dy * dy >= 196) {
        spawnParticle(e.clientX, e.clientY);
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;
      }

      ensureAnimating();
    };

    const handleMouseDown = () => {
      isPressed = true;
      ensureAnimating();
    };

    const handleMouseUp = () => {
      isPressed = false;
      ensureAnimating();
    };

    const handleMouseLeaveWindow = () => {
      hasPointer = false;
      releaseCardMagnet();
      orbEl.style.opacity = '0';
      followerEl.style.opacity = '0';
      glowEl.style.opacity = '0';
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const handleMouseEnterWindow = () => {
      if (hasPointer) {
        document.documentElement.classList.add('has-custom-cursor');
        orbEl.style.opacity = '';
        followerEl.style.opacity = '';
        glowEl.style.opacity = '';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      releaseCardMagnet();
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Soft Mouse-Following Ambient Lavender Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="magnora-cursor-glow pointer-events-none fixed top-0 left-0 z-30 opacity-0"
      />

      {/* Subtle Lavender Particle Trail Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9997]"
      />

      {/* Secondary Semi-Transparent Trailing Circle Follower */}
      <div
        ref={followerRef}
        aria-hidden="true"
        data-state="default"
        className="magnora-cursor-follower pointer-events-none fixed top-0 left-0 z-[9998] opacity-0"
      />

      {/* Primary Glowing Lavender Glass Orb Cursor */}
      <div
        ref={orbRef}
        aria-hidden="true"
        data-state="default"
        className="magnora-cursor-orb pointer-events-none fixed top-0 left-0 z-[9999] opacity-0"
      />
    </>
  );
};
