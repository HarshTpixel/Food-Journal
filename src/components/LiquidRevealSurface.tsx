import { useEffect, useId, useRef, useState } from 'react';
import { EditorialImage } from './EditorialImage';

interface DropNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  wobble: number;
}

interface LiquidRevealSurfaceProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imageClassName?: string;
  revealRadius?: number;
  ambientIdle?: boolean;
  globalPointer?: boolean;
  veilTone?: 'espresso' | 'silver';
  showSpecularity?: boolean;
}

const TOTAL_NODES = 22;
const CORE_COUNT = 4;

export function LiquidRevealSurface({
  src,
  alt,
  fallbackTitle,
  className = '',
  imageClassName = 'w-full h-full object-cover',
  revealRadius = 115,
  ambientIdle = false,
  globalPointer = false,
  veilTone = 'espresso',
  showSpecularity = true,
}: LiquidRevealSurfaceProps) {
  const uid = useId().replace(/:/g, '');
  const maskId = `liquid-mask-${uid}`;
  const filterId = `liquid-goo-${uid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const gooGroupRef = useRef<SVGGElement>(null);
  const specCanvasRef = useRef<HTMLCanvasElement>(null);
  const maskRectRef = useRef<SVGRectElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const gooGroup = gooGroupRef.current;
    const specCanvas = specCanvasRef.current;
    if (!container || !gooGroup) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    gooGroup.innerHTML = '';
    const circles: SVGCircleElement[] = [];
    for (let i = 0; i < TOTAL_NODES; i++) {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '-9999');
      c.setAttribute('cy', '-9999');
      c.setAttribute('r', '0');
      gooGroup.appendChild(c);
      circles.push(c);
    }

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 600;

    const updateDimensions = () => {
      width = container.clientWidth || 1;
      height = container.clientHeight || 1;

      if (maskRectRef.current) {
        maskRectRef.current.setAttribute('width', String(width));
        maskRectRef.current.setAttribute('height', String(height));
      }
      if (filterRef.current) {
        filterRef.current.setAttribute('x', '-60');
        filterRef.current.setAttribute('y', '-60');
        filterRef.current.setAttribute('width', String(width + 120));
        filterRef.current.setAttribute('height', String(height + 120));
      }
      if (specCanvas && showSpecularity) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        specCanvas.width = Math.round(width * dpr);
        specCanvas.height = Math.round(height * dpr);
      }
    };

    updateDimensions();
    const ro = new ResizeObserver(updateDimensions);
    ro.observe(container);

    let isInView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView && (ambientIdle || activeDrops.length > 0 || pointerInside)) {
          startLoop();
        }
      },
      { rootMargin: '120px' }
    );
    io.observe(container);

    // Physics state
    let pointerInside = false;
    let hasInteracted = false;
    let targetX = width * 0.68;
    let targetY = height * 0.44;
    let curX = targetX;
    let curY = targetY;
    let prevCurX = curX;
    let prevCurY = curY;
    let coreIntensity = ambientIdle ? 1 : 0;
    let surgeBoost = 0;
    let lastSpawnX = curX;
    let lastSpawnY = curY;
    let lastTime = performance.now();
    let rafId = 0;

    const activeDrops: DropNode[] = [];

    const spawnDrop = (x: number, y: number, vx: number, vy: number, radiusScale = 1) => {
      const maxDrops = TOTAL_NODES - CORE_COUNT;
      if (activeDrops.length >= maxDrops) {
        activeDrops.shift();
      }
      const speed = Math.hypot(vx, vy);
      const baseR = revealRadius * (0.34 + Math.min(0.32, speed * 0.015)) * radiusScale;
      activeDrops.push({
        x,
        y,
        vx: vx * 0.22 + (Math.random() - 0.5) * 0.7,
        vy: vy * 0.22 + (Math.random() - 0.5) * 0.7,
        radius: baseR,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.45,
        wobble: Math.random() * Math.PI * 2,
      });
    };

    const handlePointerPosition = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const inside =
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom;

      if (inside) {
        const localX = clientX - rect.left;
        const localY = clientY - rect.top;
        if (!pointerInside) {
          pointerInside = true;
          if (!hasInteracted && !ambientIdle) {
            curX = localX;
            curY = localY;
            prevCurX = localX;
            prevCurY = localY;
            lastSpawnX = localX;
            lastSpawnY = localY;
          }
          hasInteracted = true;
        }
        targetX = localX;
        targetY = localY;
        startLoop();
      } else if (pointerInside) {
        pointerInside = false;
      }
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      handlePointerPosition(e.clientX, e.clientY);
    };

    const onLocalPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerInside = true;
      if (!hasInteracted && !ambientIdle) {
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        curX = lx;
        curY = ly;
        prevCurX = lx;
        prevCurY = ly;
        lastSpawnX = lx;
        lastSpawnY = ly;
      }
      hasInteracted = true;
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      startLoop();
    };

    const onLocalPointerLeave = () => {
      pointerInside = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        surgeBoost = 1;
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        for (let k = 0; k < 5; k++) {
          const angle = (Math.PI * 2 * k) / 5 + Math.random() * 0.4;
          spawnDrop(
            lx + Math.cos(angle) * 14,
            ly + Math.sin(angle) * 14,
            Math.cos(angle) * 4.5,
            Math.sin(angle) * 4.5,
            0.78
          );
        }
        startLoop();
      }
    };

    if (globalPointer) {
      window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
    } else {
      container.addEventListener('pointermove', onLocalPointerMove, { passive: true });
      container.addEventListener('pointerleave', onLocalPointerLeave, { passive: true });
      container.addEventListener('pointerdown', onPointerDown, { passive: true });
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;

      if (!isInView) {
        rafId = 0;
        return;
      }

      const t = now * 0.001;

      // Ambient resting fluid drift on Hero when pointer is away
      if (ambientIdle && !pointerInside) {
        const restX = width * 0.68 + Math.cos(t * 0.45) * Math.min(width * 0.08, 76);
        const restY = height * 0.42 + Math.sin(t * 0.62) * Math.min(height * 0.07, 52);
        targetX = restX;
        targetY = restY;
      }

      const desiredIntensity = pointerInside || ambientIdle ? 1 : 0;
      coreIntensity += (desiredIntensity - coreIntensity) * Math.min(1, dt * (pointerInside ? 9 : 4.2));
      surgeBoost = Math.max(0, surgeBoost - dt * 1.6);

      // Damped spring follow
      const followRate = pointerInside ? 14 : 3.5;
      curX += (targetX - curX) * Math.min(1, dt * followRate);
      curY += (targetY - curY) * Math.min(1, dt * followRate);

      const vx = curX - prevCurX;
      const vy = curY - prevCurY;
      prevCurX = curX;
      prevCurY = curY;

      const distSinceSpawn = Math.hypot(curX - lastSpawnX, curY - lastSpawnY);
      if (distSinceSpawn > 10 && coreIntensity > 0.15) {
        spawnDrop(curX, curY, vx, vy, pointerInside ? 1 : 0.72);
        lastSpawnX = curX;
        lastSpawnY = curY;
      }

      // Update trailing droplets
      for (let i = activeDrops.length - 1; i >= 0; i--) {
        const d = activeDrops[i];
        d.life += dt;
        if (d.life >= d.maxLife) {
          activeDrops.splice(i, 1);
          continue;
        }
        d.x += d.vx + Math.sin(t * 2.4 + d.wobble) * 0.28;
        d.y += d.vy + Math.cos(t * 2.1 + d.wobble) * 0.28;
        d.vx *= 0.94;
        d.vy *= 0.94;
      }

      // Update SVG core metaball lobes (0..CORE_COUNT-1)
      const speed = Math.hypot(vx, vy);
      const speedStretch = Math.min(26, speed * 0.9);
      const moveAngle = Math.atan2(vy, vx);
      const surgeScale = 1 + surgeBoost * 0.36;

      for (let i = 0; i < CORE_COUNT; i++) {
        const c = circles[i];
        const phase = t * (1.35 + i * 0.31) + i * 1.57;
        const orbitR = revealRadius * (i === 0 ? 0.06 : 0.21) * coreIntensity;
        const ox = Math.cos(phase) * orbitR - (i > 0 ? Math.cos(moveAngle) * speedStretch * (i * 0.25) : 0);
        const oy = Math.sin(phase * 1.13) * orbitR - (i > 0 ? Math.sin(moveAngle) * speedStretch * (i * 0.25) : 0);
        const lobeBase = i === 0 ? 0.86 : 0.54 + Math.sin(t * 1.8 + i) * 0.08;
        const r = Math.max(0, revealRadius * lobeBase * coreIntensity * surgeScale);

        c.setAttribute('cx', (curX + ox).toFixed(1));
        c.setAttribute('cy', (curY + oy).toFixed(1));
        c.setAttribute('r', r.toFixed(1));
      }

      // Update SVG trailing droplet circles
      for (let i = CORE_COUNT; i < TOTAL_NODES; i++) {
        const c = circles[i];
        const drop = activeDrops[i - CORE_COUNT];
        if (!drop) {
          c.setAttribute('r', '0');
          continue;
        }
        const progress = drop.life / drop.maxLife;
        const r = Math.max(0, drop.radius * Math.pow(1 - progress, 1.25));
        c.setAttribute('cx', drop.x.toFixed(1));
        c.setAttribute('cy', drop.y.toFixed(1));
        c.setAttribute('r', r.toFixed(1));
      }

      // Specular liquid meniscus canvas highlights
      if (specCanvas && showSpecularity) {
        const ctx = specCanvas.getContext('2d');
        if (ctx) {
          const dpr = specCanvas.width / Math.max(1, width);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, width, height);

          if (coreIntensity > 0.04) {
            const glowR = revealRadius * (1.06 + surgeBoost * 0.34) * coreIntensity;
            const rimGrad = ctx.createRadialGradient(curX, curY, glowR * 0.55, curX, curY, glowR);
            rimGrad.addColorStop(0, 'rgba(253, 145, 110, 0)');
            rimGrad.addColorStop(0.76, `rgba(253, 145, 110, ${(0.12 * coreIntensity).toFixed(3)})`);
            rimGrad.addColorStop(0.92, `rgba(255, 240, 224, ${(0.22 * coreIntensity).toFixed(3)})`);
            rimGrad.addColorStop(1, 'rgba(253, 145, 110, 0)');
            ctx.fillStyle = rimGrad;
            ctx.beginPath();
            ctx.arc(curX, curY, glowR, 0, Math.PI * 2);
            ctx.fill();
          }

          for (let i = 0; i < activeDrops.length; i++) {
            const d = activeDrops[i];
            const progress = d.life / d.maxLife;
            const r = d.radius * Math.pow(1 - progress, 1.2) * 0.96;
            if (r < 4) continue;
            ctx.strokeStyle = `rgba(253, 145, 110, ${((1 - progress) * 0.24).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      const stillSettling =
        ambientIdle || pointerInside || coreIntensity > 0.01 || activeDrops.length > 0 || surgeBoost > 0.01;
      if (stillSettling) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isInView) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (ambientIdle) {
      startLoop();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (globalPointer) {
        window.removeEventListener('pointermove', onWindowPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
      } else {
        container.removeEventListener('pointermove', onLocalPointerMove);
        container.removeEventListener('pointerleave', onLocalPointerLeave);
        container.removeEventListener('pointerdown', onPointerDown);
      }
    };
  }, [ambientIdle, globalPointer, reducedMotion, revealRadius, showSpecularity]);

  if (reducedMotion) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <EditorialImage
          src={src}
          alt={alt}
          fallbackTitle={fallbackTitle}
          className={imageClassName}
        />
      </div>
    );
  }

  const veilClasses =
    veilTone === 'espresso'
      ? 'grayscale contrast-[1.08] brightness-[0.58] sepia-[0.22]'
      : 'grayscale contrast-[1.1] brightness-[0.72] sepia-[0.1]';

  const blurStd = Math.max(8, Math.round(revealRadius * 0.11));

  return (
    <div
      ref={containerRef}
      data-liquid-surface="true"
      className={`relative overflow-hidden ${className}`}
    >
      {/* Base veiled monochrome culinary print */}
      <EditorialImage
        src={src}
        alt={alt}
        fallbackTitle={fallbackTitle}
        className={`${imageClassName} ${veilClasses}`}
      />

      {/* SVG gooey metaball mask definition */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <filter
            ref={filterRef}
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="-60"
            y="-60"
            width="1600"
            height="1200"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation={blurStd} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
          </filter>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <rect ref={maskRectRef} x="0" y="0" width="100%" height="100%" fill="black" />
            <g ref={gooGroupRef} filter={`url(#${filterId})`} fill="white" />
          </mask>
        </defs>
      </svg>

      {/* Vibrant full-color layer revealed inside the liquid metaball mask */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          maskImage: `url(#${maskId})`,
          WebkitMaskImage: `url(#${maskId})`,
          maskRepeat: 'no-repeat',
          maskSize: '100% 100%',
        }}
      >
        <EditorialImage
          src={src}
          alt={alt}
          fallbackTitle={fallbackTitle}
          className={`${imageClassName} saturate-[1.12] contrast-[1.04]`}
        />
      </div>

      {/* Delicate warm meniscus rim & droplet specularity */}
      {showSpecularity && (
        <canvas
          ref={specCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}
    </div>
  );
}
