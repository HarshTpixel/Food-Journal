import { useEffect, useRef, useState } from 'react';
import {
  FOOD_FLAIR_SEQUENCE,
  FoodFlairGraphic,
  type FoodFlairKind,
} from './FoodFlairIcons';

interface TrailSample {
  x: number;
  y: number;
  life: number;
}

interface FoodDropSlot {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  scaleBase: number;
  bornAt: number;
  age: number;
  maxAge: number;
}

const POOL_SIZE = 16;
const FOOD_ITEMS: FoodFlairKind[] = Array.from(
  { length: POOL_SIZE },
  (_, i) => FOOD_FLAIR_SEQUENCE[i % FOOD_FLAIR_SEQUENCE.length]
);

export function LiquidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flairRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setEnabled(fineMq.matches && !motionMq.matches);
    };
    sync();
    fineMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      fineMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });

    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let prevRingX = -100;
    let prevRingY = -100;
    let lastDropX = -9999;
    let lastDropY = -9999;
    let lastDropTime = 0;
    let lastMoveX = 0;
    let lastMoveY = 0;
    let nextSlotIndex = 0;
    let hoverMode: 'default' | 'interactive' | 'surface' = 'default';
    let ringRadius = 15;
    let opacity = 0;
    let pressScale = 1;
    let lastTime = performance.now();
    let rafId = 0;

    const trail: TrailSample[] = [];
    const drops: FoodDropSlot[] = Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      rotation: 0,
      rotSpeed: 0,
      scaleBase: 1,
      bornAt: 0,
      age: 0,
      maxAge: 1,
    }));

    const classifyTarget = (el: EventTarget | null): 'default' | 'interactive' | 'surface' => {
      if (!(el instanceof Element)) return 'default';
      if (el.closest('[data-liquid-surface="true"]')) return 'surface';
      if (el.closest('a, button, [role="button"], input, select, textarea, article')) {
        return 'interactive';
      }
      return 'default';
    };

    const spawnFoodDrop = (x: number, y: number, moveDx: number, moveDy: number) => {
      const slot = drops[nextSlotIndex];
      nextSlotIndex = (nextSlotIndex + 1) % POOL_SIZE;

      slot.active = true;
      slot.x = x + (Math.random() - 0.5) * 10;
      slot.y = y + (Math.random() - 0.5) * 8;
      slot.vx = Math.max(-110, Math.min(110, moveDx * 2.8)) + (Math.random() - 0.5) * 38;
      slot.vy = -42 - Math.random() * 34 + Math.max(-32, Math.min(32, moveDy * 1.2));
      slot.rotation = Math.max(-24, Math.min(24, moveDx * 0.55)) + (Math.random() - 0.5) * 20;
      slot.rotSpeed = (Math.random() - 0.5) * 120;
      slot.scaleBase = 0.85 + Math.random() * 0.2;
      slot.bornAt = performance.now();
      slot.age = 0;
      slot.maxAge = 0.88 + Math.random() * 0.22;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!visible) {
        ringX = e.clientX;
        ringY = e.clientY;
        prevRingX = e.clientX;
        prevRingY = e.clientY;
        lastMoveX = e.clientX;
        lastMoveY = e.clientY;
        lastDropX = e.clientX;
        lastDropY = e.clientY;
      }
      visible = true;
      const moveDx = e.clientX - lastMoveX;
      const moveDy = e.clientY - lastMoveY;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;

      targetX = e.clientX;
      targetY = e.clientY;
      hoverMode = classifyTarget(e.target);

      const last = trail[trail.length - 1];
      const dist = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) : 999;
      if (dist > 4) {
        trail.push({
          x: e.clientX,
          y: e.clientY,
          life: 0,
        });
        if (trail.length > 22) trail.shift();
      }

      // Drop burger / pizza / fries / pasta along cursor motion (GSAP flair cadence)
      const isFormControl =
        e.target instanceof Element && Boolean(e.target.closest('input, textarea, select'));
      const dropDist = Math.hypot(e.clientX - lastDropX, e.clientY - lastDropY);
      const now = performance.now();
      if (!isFormControl && dropDist >= 64 && now - lastDropTime >= 48) {
        spawnFoodDrop(e.clientX, e.clientY, moveDx, moveDy);
        lastDropX = e.clientX;
        lastDropY = e.clientY;
        lastDropTime = now;
      }

      startLoop();
    };

    const onPointerLeave = () => {
      visible = false;
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      pressScale = 0.78;
      const isFormControl =
        e.target instanceof Element && Boolean(e.target.closest('input, textarea, select'));
      if (!isFormControl) {
        spawnFoodDrop(e.clientX, e.clientY, (Math.random() - 0.5) * 26, -15);
      }
      startLoop();
    };

    const onPointerUp = () => {
      pressScale = 1.12;
      startLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;

      opacity += ((visible ? 1 : 0) - opacity) * Math.min(1, dt * 10);
      pressScale += (1 - pressScale) * Math.min(1, dt * 11);

      ringX += (targetX - ringX) * Math.min(1, dt * 16);
      ringY += (targetY - ringY) * Math.min(1, dt * 16);

      const vx = ringX - prevRingX;
      const vy = ringY - prevRingY;
      prevRingX = ringX;
      prevRingY = ringY;

      const targetRadius = hoverMode === 'surface' ? 28 : hoverMode === 'interactive' ? 23 : 15;
      ringRadius += (targetRadius * pressScale - ringRadius) * Math.min(1, dt * 14);

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life += dt;
        if (trail[i].life > 0.28) {
          trail.splice(i, 1);
        }
      }

      // Update pooled food drops with gravity & pop-in / fade-out curves
      let anyDropActive = false;
      for (let i = 0; i < POOL_SIZE; i++) {
        const drop = drops[i];
        const el = flairRefs.current[i];
        if (!drop.active) {
          if (el && el.style.opacity !== '0') {
            el.style.opacity = '0';
          }
          continue;
        }

        drop.age = (now - drop.bornAt) / 1000;
        if (drop.age >= drop.maxAge) {
          drop.active = false;
          if (el) el.style.opacity = '0';
          continue;
        }

        anyDropActive = true;
        drop.vy += 320 * dt; // Gravity drop
        drop.vx *= Math.pow(0.28, dt);
        drop.x += drop.vx * dt;
        drop.y += drop.vy * dt;
        drop.rotation += drop.rotSpeed * dt;

        const p = drop.age / drop.maxAge;
        // GSAP-style spring pop in (0..0.16), settle (0.16..0.55), shrink & fade out (0.55..1)
        let scale = drop.scaleBase;
        if (p < 0.16) {
          const k = p / 0.16;
          scale = drop.scaleBase * (0.25 + 0.85 * Math.sin(k * Math.PI * 0.5));
        } else if (p > 0.55) {
          const k = (p - 0.55) / 0.45;
          scale = drop.scaleBase * Math.max(0.15, 1 - k * 0.72);
        }
        const dropOpacity =
          p < 0.1 ? p / 0.1 : p > 0.58 ? Math.max(0, 1 - (p - 0.58) / 0.42) : 1;

        if (el) {
          el.style.transform = `translate3d(${drop.x.toFixed(1)}px, ${drop.y.toFixed(
            1
          )}px, 0) translate(-50%, -50%) rotate(${drop.rotation.toFixed(1)}deg) scale(${scale.toFixed(
            3
          )})`;
          el.style.opacity = dropOpacity.toFixed(3);
        }
      }

      ctx.clearRect(0, 0, width, height);

      if (opacity > 0.01) {
        if (trail.length > 2) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const alpha = Math.max(0, (1 - p1.life / 0.28) * 0.28 * opacity);
            const lw = Math.max(0.6, (1 - p1.life / 0.28) * 6.5);
            ctx.strokeStyle = `rgba(155, 68, 40, ${alpha.toFixed(3)})`;
            ctx.lineWidth = lw;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }

        const speed = Math.hypot(vx, vy);
        const angle = Math.atan2(vy, vx);
        const stretch = Math.min(0.42, speed * 0.022);

        ctx.save();
        ctx.translate(ringX, ringY);
        ctx.rotate(angle);
        ctx.scale(1 + stretch, 1 - stretch * 0.55);

        if (hoverMode !== 'default') {
          ctx.fillStyle =
            hoverMode === 'surface'
              ? `rgba(253, 145, 110, ${(0.12 * opacity).toFixed(3)})`
              : `rgba(155, 68, 40, ${(0.08 * opacity).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.strokeStyle =
          hoverMode === 'surface'
            ? `rgba(253, 145, 110, ${(0.72 * opacity).toFixed(3)})`
            : `rgba(155, 68, 40, ${(0.55 * opacity).toFixed(3)})`;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const active =
        visible ||
        anyDropActive ||
        opacity > 0.01 ||
        trail.length > 0 ||
        Math.hypot(targetX - ringX, targetY - ringY) > 0.25;

      if (active) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[79] pointer-events-none overflow-hidden select-none"
      >
        {FOOD_ITEMS.map((kind, idx) => (
          <div
            key={`${kind}-${idx}`}
            ref={(el) => {
              flairRefs.current[idx] = el;
            }}
            data-food-flair={kind}
            className="absolute top-0 left-0 w-7 h-7 will-change-transform opacity-0"
          >
            <FoodFlairGraphic kind={kind} />
          </div>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[80] w-full h-full pointer-events-none"
      />
    </>
  );
}
