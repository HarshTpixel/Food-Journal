"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Menu,
  Play,
  Search,
  Star,
  ThumbsDown,
  ThumbsUp,
  UtensilsCrossed,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/*
 * Dish Orbit Carousel: editorial kitchen display menu.
 * Plated dishes sit on the left; changing dish swings the current plate out
 * over the top along an orbital arc while the next swings in from the other
 * side. The two-weight title wipes out and back in, the chef card and its
 * coloured rating badge cross-fade, and a pastel band morphs behind the scene.
 */

export type Dish = {
  /** The thin first title line, e.g. "Brittany". */
  title: string;
  /** The heavy second title line, e.g. "Scallop". */
  subtitle: string;
  /** Plate or culinary photograph, cropped inside a porcelain medallion. */
  image: string;
  alt?: string;
  /** Small line above the title. Defaults to "#n Most loved dish". */
  eyebrow?: string;
  /** Two-line label under the thumbnail. Defaults to title + subtitle. */
  label?: string;
  rating: number;
  chef: string;
  /** Kitchen or restaurant, under the chef's name. */
  kitchen?: string;
  description: string;
  likes: number;
  ingredients?: string[];
  /** Badge and band colour: hex or rgb(), so the band can morph between dishes. */
  accent: string;
};

export type DishOrbitCarouselProps = {
  dishes: Dish[];
  /** Root height. A definite length: percentages collapse on a host page. */
  height?: string;
  /** Top sticky clearance in px or CSS length (e.g. "76px" under a sticky navbar). */
  stickyTop?: string;
  /** Optional photo behind the display, washed by the theme background. */
  backdrop?: string;
  /** Scroll on forever when used standalone; false lets users scroll smoothly onto following sections. */
  loop?: boolean;
  /** Optional @font-face WOFF2 URL; null uses the host stylesheet fonts. */
  fontSrc?: string | null;
  playLabel?: string;
  orderLabel?: string;
  onPlay?: (dish: Dish, index: number) => void;
  onOrder?: (dish: Dish, index: number) => void;
  onSearchClick?: (dish: Dish, index: number) => void;
  onMenuClick?: (dish: Dish, index: number) => void;
  onChange?: (index: number) => void;
  className?: string;
};

// #region carousel geometry
export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0;
  return ((Math.round(i) % n) + n) % n;
}

/** Which way to swing when jumping from one dish to another: the shorter way round. */
export function stepDirection(from: number, to: number, n: number): 1 | -1 {
  if (n <= 0) return 1;
  const fwd = (((to - from) % n) + n) % n;
  return fwd <= n - fwd ? 1 : -1;
}

/** Scroll stretches in the section: one per dish change, plus one back round to the first when looping. */
export function scrollSteps(n: number, loop: boolean): number {
  return Math.max(0, loop ? n : n - 1);
}

/** The scroll stretch for dish `i` nearest the current one (when looping, dish 0 is also the last stretch). */
export function segmentFor(i: number, current: number, n: number, loop: boolean): number {
  return loop && i === 0 && current > n / 2 ? n : i;
}

/** First thumbnail shown in the strip window, keeping the current one in view. */
export function stripStart(index: number, n: number, visible: number): number {
  if (n <= visible) return 0;
  return Math.max(0, Math.min(index - 1, n - visible));
}

/** Title font size so a line of `chars` characters fits `width` px at `em` average glyph width. */
export function fitSize(chars: number, max: number, width: number, em: number): number {
  return Math.min(max, width / (Math.max(1, chars) * em));
}

/**
 * The pastel band: a thick stroke along the plates' orbit circle, tapering at
 * both ends. Angles in degrees, screen space (0 = right, 90 = straight down).
 */
export function arcPath(
  a0: number,
  a1: number,
  cx: number,
  cy: number,
  r: number,
  w: number,
  steps = 48
): string {
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
    const h = (w / 2) * Math.pow(Math.sin(Math.PI * t), 0.45);
    const c = Math.cos(a);
    const s = Math.sin(a);
    outer.push((cx + c * (r + h)).toFixed(1) + " " + (cy + s * (r + h)).toFixed(1));
    inner.push((cx + c * (r - h)).toFixed(1) + " " + (cy + s * (r - h)).toFixed(1));
  }
  return "M" + outer.join("L") + "L" + inner.reverse().join("L") + "Z";
}

/** Where the band rests for each dish, as [start, end] angles along the orbit. */
export const ARC_REST = [
  [50, 98],
  [46, 124],
  [60, 126],
  [40, 100],
];
export function arcRest(index: number): number[] {
  return ARC_REST[((index % ARC_REST.length) + ARC_REST.length) % ARC_REST.length];
}

/** The band mid-swap: it stretches to trail between the outgoing and incoming plate. */
export const ARC_SWEEP = [38, 146];
// #endregion

// The plates' orbit: its pivot sits above the canvas (the .dsh-orbit transform-origin).
const ORBIT_X = 299;
const ORBIT_Y = -450;
const ORBIT_R = 650;
const SCROLL_PER_DISH = 0.65;
const SWING = 50;
const ITEM = 118;
const VISIBLE = 4;

const FONT = "dsh-face";

const CSS =
  ".dsh-trk{position:relative;width:100%}" +
  ".dsh-root{position:sticky;overflow:hidden;width:100%;background:var(--color-background);color:var(--color-foreground);" +
  "font-family:'Outfit'," +
  FONT +
  ",ui-sans-serif,system-ui,sans-serif;container-type:inline-size;-webkit-tap-highlight-color:transparent}" +
  ".dsh-root *{box-sizing:border-box}" +
  ".dsh-bd{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none}" +
  ".dsh-wash{position:absolute;inset:0;background:color-mix(in oklab,var(--color-background) 62%,transparent);pointer-events:none}" +
  ".dsh-dim{position:absolute;inset:0;background:var(--color-background);mix-blend-mode:multiply;opacity:.56;pointer-events:none}" +
  ".dsh-root:focus-visible{outline:2px solid var(--color-primary);outline-offset:-4px}" +
  ".dsh-canvas{position:absolute;left:50%;top:50%;width:960px;height:520px;transform:translate(-50%,-50%) scale(var(--dsh-s,1));transform-origin:50% 50%}" +
  ".dsh-arc{position:absolute;left:0;top:0;width:960px;height:520px;overflow:visible;pointer-events:none}" +
  ".dsh-btn{appearance:none;border:0;background:none;color:inherit;font:inherit;padding:0;margin:0;cursor:pointer}" +
  ".dsh-btn:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px;border-radius:10px}" +
  ".dsh-ico{width:20px;height:20px}" +
  ".dsh-top{position:absolute;left:800px;top:42px;display:flex;gap:14px}" +
  ".dsh-top .dsh-btn{width:36px;height:36px;display:grid;place-items:center;border-radius:10px;background:color-mix(in oklab,var(--color-card) 68%,transparent);border:1px solid color-mix(in oklab,var(--color-foreground) 10%,transparent);transition:background .2s}" +
  ".dsh-top .dsh-btn:hover{background:var(--color-card)}" +
  ".dsh-pager{position:absolute;left:76px;top:172px;display:flex;flex-direction:column;align-items:center;gap:7px}" +
  ".dsh-dot{width:14px;height:10px;display:grid;place-items:center}" +
  ".dsh-dot i{display:block;width:3px;height:3px;border-radius:3px;background:var(--color-foreground);opacity:.45;transition:height .45s cubic-bezier(.3,.7,.2,1),opacity .3s}" +
  ".dsh-dot[aria-current] i{height:22px;opacity:.9}" +
  ".dsh-dot[aria-current]{height:26px}" +
  ".dsh-dot{transition:height .45s cubic-bezier(.3,.7,.2,1)}" +
  ".dsh-plates{position:absolute;left:130px;top:82px;width:245px;height:245px;touch-action:pan-y}" +
  ".dsh-orbit{position:absolute;inset:0;transform-origin:69% -217%;visibility:hidden;will-change:transform}" +
  ".dsh-plate-frame{width:100%;height:100%;border-radius:9999px;padding:11px;background:linear-gradient(145deg,#ffffff 0%,#f5efe7 100%);border:1px solid rgba(36,20,13,.1);" +
  "box-shadow:0 20px 30px -10px rgba(36,20,13,.24),0 6px 10px -2px rgba(36,20,13,.12),inset 0 2px 6px rgba(255,255,255,.9)}" +
  ".dsh-plate-inner{width:100%;height:100%;border-radius:9999px;overflow:hidden;position:relative;border:1px solid rgba(36,20,13,.08)}" +
  ".dsh-plate-inner>img{display:block;width:100%;height:100%;object-fit:cover;user-select:none;-webkit-user-drag:none}" +
  ".dsh-plate-fallback{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18px;gap:6px}" +
  ".dsh-head{position:absolute;left:388px;top:96px;width:330px;height:150px}" +
  ".dsh-hd{position:absolute;inset:0;visibility:hidden}" +
  ".dsh-eye{font-size:12.5px;font-weight:600;letter-spacing:.03em;margin:0 0 4px 2px;color:var(--color-primary)}" +
  ".dsh-t1,.dsh-t2{display:block;white-space:nowrap;line-height:1;text-transform:uppercase;margin:0}" +
  ".dsh-t1{font-weight:200;letter-spacing:-.015em;margin-top:6px}" +
  ".dsh-t2{font-weight:800;letter-spacing:-.025em;margin-top:6px;color:color-mix(in oklab,var(--color-foreground) 88%,transparent)}" +
  ".dsh-acts{position:absolute;left:396px;top:280px;display:flex;gap:34px;font-size:12.5px;font-weight:600}" +
  ".dsh-acts .dsh-btn{display:flex;align-items:center;gap:8px;padding:6px 0;transition:color .2s}" +
  ".dsh-acts .dsh-btn:hover{color:var(--color-primary)}" +
  ".dsh-acts .dsh-ico{width:14px;height:14px}" +
  ".dsh-card{position:absolute;left:722px;top:128px;width:228px;padding:18px 20px 20px;border-radius:20px;" +
  "background:color-mix(in oklab,var(--color-card) 82%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);" +
  "border:1px solid color-mix(in oklab,var(--color-foreground) 9%,transparent);" +
  "box-shadow:0 1px 0 color-mix(in oklab,var(--color-foreground) 6%,transparent) inset,0 18px 40px -24px rgba(36,20,13,.22)}" +
  ".dsh-tabs{display:flex;justify-content:space-between;padding:0 6px 0 12px;font-size:12px;margin-bottom:18px}" +
  ".dsh-tab{color:var(--color-muted-foreground);font-weight:500;padding:3px 0}" +
  ".dsh-tab[aria-selected=true]{color:var(--color-foreground);font-weight:700}" +
  ".dsh-bodies{display:grid}" +
  ".dsh-body{grid-area:1/1;visibility:hidden}" +
  ".dsh-rate{position:relative;height:62px;margin:0 0 14px 4px}" +
  ".dsh-badge{position:absolute;left:0;top:0;width:46px;height:62px;border-radius:10px}" +
  ".dsh-badge svg{position:absolute;left:17px;bottom:9px;width:12px;height:12px;fill:var(--color-foreground);opacity:.85}" +
  ".dsh-num{position:absolute;left:10px;top:4px;font-size:36px;font-weight:700;letter-spacing:-.04em;line-height:1}" +
  ".dsh-chef{font-size:17px;font-weight:600;letter-spacing:-.01em;margin:0;line-height:1.2}" +
  ".dsh-kit{font-size:10.5px;color:var(--color-muted-foreground);margin:3px 0 11px}" +
  ".dsh-desc{font-size:12px;line-height:1.42;margin:0;min-height:52px}" +
  ".dsh-ing{display:flex;flex-wrap:wrap;gap:5px;margin:0;padding:0;list-style:none;min-height:52px;align-content:flex-start}" +
  ".dsh-ing li{font-size:10.5px;padding:4px 8px;border-radius:99px;background:color-mix(in oklab,var(--color-foreground) 7%,transparent)}" +
  ".dsh-react{display:flex;gap:12px;margin-top:18px}" +
  ".dsh-like{display:flex;align-items:center;gap:8px;height:34px;padding:0 14px 0 10px;border-radius:99px;font-size:10.5px;font-weight:600;" +
  "background:color-mix(in oklab,var(--color-foreground) 6%,transparent);transition:background .25s}" +
  ".dsh-meh{width:34px;height:34px;display:grid;place-items:center;border-radius:99px;background:color-mix(in oklab,var(--color-foreground) 6%,transparent)}" +
  ".dsh-react .dsh-ico{width:15px;height:15px}" +
  ".dsh-react [aria-pressed=true]{background:color-mix(in oklab,var(--color-primary) 16%,transparent);color:var(--color-primary)}" +
  ".dsh-strip{position:absolute;left:130px;top:362px;width:550px;height:122px;display:flex;align-items:center}" +
  ".dsh-arrow{width:36px;height:36px;display:grid;place-items:center;flex:none}" +
  ".dsh-arrow svg{width:12px;height:16px;fill:currentColor}" +
  ".dsh-win{position:relative;width:" +
  ITEM * VISIBLE +
  "px;height:122px;overflow:hidden;flex:none;margin:0 2px;" +
  "-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}" +
  ".dsh-track{position:absolute;left:0;top:0;display:flex;transition:transform .6s cubic-bezier(.65,0,.35,1)}" +
  ".dsh-th{width:" +
  ITEM +
  "px;height:122px;display:flex;justify-content:center;padding-top:3px}" +
  ".dsh-th .dsh-btn{width:86px;height:116px;border-radius:14px;display:flex;flex-direction:column;align-items:center;gap:7px;padding-top:9px;transition:background .45s,box-shadow .45s}" +
  ".dsh-th .dsh-btn[aria-current]{background:color-mix(in oklab,var(--color-card) 82%,transparent);box-shadow:0 10px 24px -16px rgba(36,20,13,.3)}" +
  ".dsh-plate-sm{width:56px;height:56px;border-radius:9999px;padding:3px;background:#ffffff;border:1px solid rgba(36,20,13,.1);box-shadow:0 5px 10px rgba(36,20,13,.15);overflow:hidden;transition:transform .45s}" +
  ".dsh-plate-sm img{width:100%;height:100%;border-radius:9999px;object-fit:cover;display:block}" +
  ".dsh-th .dsh-btn[aria-current] .dsh-plate-sm{transform:scale(1.07)}" +
  ".dsh-th span{font-size:10px;line-height:1.25;text-align:center;font-weight:600;color:color-mix(in oklab,var(--color-foreground) 80%,transparent);max-width:78px}" +
  ".dsh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  "@container (max-width:639px){" +
  ".dsh-canvas{position:relative;left:auto;top:auto;width:100%;height:auto;transform:none;display:flex;flex-direction:column;align-items:center;padding:12px 16px 18px}" +
  ".dsh-arc{width:200%;height:auto;left:-60%;top:-30px}" +
  ".dsh-top{position:relative;left:auto;top:auto;align-self:flex-end}" +
  ".dsh-pager{left:14px;top:145px}" +
  ".dsh-plates{position:relative;left:auto;top:auto;width:min(48vw,28svh);height:min(48vw,28svh);margin-top:0}" +
  ".dsh-head{position:relative;left:auto;top:auto;width:100%;height:118px;margin-top:8px}" +
  ".dsh-hd{text-align:center;transform:scale(.76);transform-origin:50% 0}" +
  ".dsh-acts{position:relative;left:auto;top:auto;margin-top:2px;gap:24px}" +
  ".dsh-card{position:relative;left:auto;top:auto;width:100%;max-width:420px;margin-top:10px;padding:14px 16px 16px}" +
  ".dsh-strip{display:none}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){.dsh-track,.dsh-dot,.dsh-dot i,.dsh-th .dsh-btn,.dsh-plate-sm,.dsh-like{transition:none}}";

const HIDE_1 = "inset(0% 0% 0% 100%)";
const HIDE_2 = "inset(0% 100% 0% 0%)";
const SHOW = "inset(0% 0% 0% 0%)";

export function DishOrbitCarousel({
  dishes,
  height = "100svh",
  stickyTop = "0px",
  backdrop,
  loop = false,
  fontSrc = null,
  playLabel = "Read Story",
  orderLabel = "Reserve Table",
  onPlay,
  onOrder,
  onSearchClick,
  onMenuClick,
  onChange,
  className,
}: DishOrbitCarouselProps) {
  const n = dishes.length;
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState("overview");
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [disliked, setDisliked] = useState<Record<number, boolean>>({});
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [backdropBroken, setBackdropBroken] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const segRef = useRef(0);
  const indexRef = useRef(0);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const orbits = useRef<(HTMLDivElement | null)[]>([]);
  const heads = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<(HTMLDivElement | null)[]>([]);
  const arcRef = useRef<SVGPathElement | null>(null);
  const arc = useRef({ a0: 0, a1: 0 });
  const shown = useRef(-1);
  const dirRef = useRef<1 | -1>(1);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedRef = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      el.style.setProperty("--dsh-s", String(Math.min(w / 960, h / 520, 1.45)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => (reducedRef.current = mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useLayoutEffect(() => {
    const from = shown.current;
    const to = index;
    const parts = (i: number) => {
      const head = heads.current[i];
      return {
        orbit: orbits.current[i],
        head,
        eye: head && head.querySelector(".dsh-eye"),
        t1: head && head.querySelector(".dsh-t1"),
        t2: head && head.querySelector(".dsh-t2"),
        body: bodies.current[i],
      };
    };
    const drawArc = () =>
      arcRef.current?.setAttribute(
        "d",
        arcPath(arc.current.a0, arc.current.a1, ORBIT_X, ORBIT_Y, ORBIT_R, 118)
      );
    const rest = arcRest(to);
    const tint = dishes[to] ? dishes[to].accent : "transparent";
    if (tlRef.current) tlRef.current.progress(1).kill();
    const b = parts(to);
    if (from === -1 || from === to || reducedRef.current) {
      for (let i = 0; i < n; i++) {
        if (i !== to) {
          const p = parts(i);
          gsap.set([p.orbit, p.head, p.body], { autoAlpha: 0 });
        }
      }
      gsap.set([b.orbit, b.head, b.body, b.eye], { autoAlpha: 1, rotation: 0, y: 0 });
      gsap.set(b.t1, { clipPath: SHOW });
      gsap.set(b.t2, { clipPath: SHOW });
      arc.current.a0 = rest[0];
      arc.current.a1 = rest[1];
      drawArc();
      if (arcRef.current) gsap.set(arcRef.current, { fill: tint });
      shown.current = to;
      return;
    }
    const a = parts(from);
    const d = dirRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null;
      },
    });
    tlRef.current = tl;
    tl.to(a.orbit, { rotation: SWING * d, duration: 0.62, ease: "power2.in" }, 0)
      .set(a.orbit, { autoAlpha: 0, rotation: 0 }, 0.62)
      .fromTo(
        b.orbit,
        { autoAlpha: 1, rotation: -SWING * d },
        { rotation: 0, duration: 0.95, ease: "power3.out" },
        0.3
      );
    tl.to(a.t1, { clipPath: HIDE_1, duration: 0.42, ease: "power2.in" }, 0)
      .to(a.t2, { clipPath: HIDE_2, duration: 0.42, ease: "power2.in" }, 0.06)
      .to(a.eye, { autoAlpha: 0, duration: 0.25 }, 0)
      .set(a.head, { autoAlpha: 0 }, 0.5)
      .set(b.head, { autoAlpha: 1 }, 0.5)
      .fromTo(b.eye, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.55)
      .fromTo(b.t1, { clipPath: HIDE_1 }, { clipPath: SHOW, duration: 0.7, ease: "power3.out" }, 0.55)
      .fromTo(b.t2, { clipPath: HIDE_2 }, { clipPath: SHOW, duration: 0.7, ease: "power3.out" }, 0.62);
    tl.to(a.body, { autoAlpha: 0, y: -6, duration: 0.3, ease: "power1.in" }, 0.05).set(
      b.body,
      { autoAlpha: 1, y: 0 },
      0.4
    );
    if (b.body) {
      tl.fromTo(
        b.body.children,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" },
        0.4
      );
    }
    tl.to(arc.current, { a0: ARC_SWEEP[0], a1: ARC_SWEEP[1], duration: 0.6, ease: "power2.inOut", onUpdate: drawArc }, 0)
      .to(arc.current, { a0: rest[0], a1: rest[1], duration: 0.85, ease: "power3.out", onUpdate: drawArc }, 0.6);
    if (arcRef.current) tl.to(arcRef.current, { fill: tint, duration: 1.1, ease: "power1.inOut" }, 0.1);
    shown.current = to;
  }, [index, n, dishes]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const select = (next: number, dir: 1 | -1) => {
    if (next === indexRef.current) return;
    dirRef.current = dir;
    indexRef.current = next;
    setIndex(next);
    onChangeRef.current?.(next);
  };

  const steps = scrollSteps(n, loop);
  useEffect(() => {
    const track = trackRef.current;
    if (!track || steps < 1) return;
    const startExpr = stickyTop && stickyTop !== "0px" ? `top ${stickyTop}` : "top top";
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: startExpr,
      end: "bottom bottom",
      snap: {
        snapTo: 1 / steps,
        duration: { min: 0.25, max: 0.65 },
        delay: 0.08,
        ease: "power2.inOut",
      },
      onUpdate: (self) => {
        if (loop && self.progress >= 1 && self.direction > 0) {
          segRef.current = 0;
          self.scroll(self.start + 1);
          select(0, 1);
          return;
        }
        const seg = Math.round(self.progress * steps);
        if (seg === segRef.current) return;
        const dir = seg > segRef.current ? 1 : -1;
        segRef.current = seg;
        select(wrapIndex(seg, n), dir);
      },
    });
    let raf = 0;
    const onWheel = (e: WheelEvent) => {
      const y = trigger.scroll();
      if (!loop || e.deltaY >= 0 || y < trigger.start - 1 || y > trigger.start + 1) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        segRef.current = n - 1;
        trigger.scroll(trigger.start + ((trigger.end - trigger.start) * (n - 1)) / steps);
        select(n - 1, -1);
      });
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    stRef.current = trigger;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      trigger.kill();
      stRef.current = null;
    };
  }, [steps, loop, n, stickyTop]);

  const go = (to: number, dir?: 1 | -1) => {
    if (n < 2) return;
    const next = wrapIndex(to, n);
    if (next === index) return;
    const st = stRef.current;
    const y = st ? st.scroll() : 0;
    if (st && y >= st.start - 1 && y <= st.end + 1) {
      const seg = segmentFor(next, segRef.current, n, loop);
      segRef.current = seg;
      st.scroll(st.start + ((st.end - st.start) * seg) / steps);
    }
    select(next, dir ?? stepDirection(index, next, n));
  };
  const step = (d: 1 | -1) => go(index + d, d);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const start = stripStart(index, n, VISIBLE);
  const dish = dishes[index];

  return (
    <div
      ref={trackRef}
      className={"dsh-trk" + (className ? " " + className : "")}
      style={{ height: "calc(" + height + " * " + (1 + steps * SCROLL_PER_DISH) + ")" }}
    >
      <div
        ref={rootRef}
        className="dsh-root"
        style={{ height, top: stickyTop }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Signature dishes orbit"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <style>
          {(fontSrc
            ? "@font-face{font-family:" +
              FONT +
              ";src:url(" +
              fontSrc +
              ") format('woff2');font-weight:100 900;font-display:swap}"
            : "") + CSS}
        </style>
        {backdrop && !backdropBroken ? (
          <img
            className="dsh-bd"
            src={backdrop}
            alt=""
            width={1200}
            height={900}
            referrerPolicy="no-referrer"
            onError={() => setBackdropBroken(true)}
          />
        ) : null}
        {backdrop && !backdropBroken ? <div className="dsh-dim" /> : null}
        {backdrop && !backdropBroken ? <div className="dsh-wash" /> : null}

        <div className="dsh-canvas">
          <svg className="dsh-arc" viewBox="0 0 960 520" aria-hidden="true">
            <path ref={arcRef} style={{ opacity: 0.38 }} />
          </svg>

          <div className="dsh-top">
            <button
              type="button"
              className="dsh-btn"
              aria-label="Browse all featured dishes"
              onClick={() => dish && onSearchClick?.(dish, index)}
            >
              <Search className="dsh-ico" strokeWidth={1.7} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="dsh-btn"
              aria-label="Explore full curated directory"
              onClick={() => dish && onMenuClick?.(dish, index)}
            >
              <Menu className="dsh-ico" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <div className="dsh-pager" role="tablist" aria-label="Choose a dish">
            {dishes.map((d, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                className="dsh-btn dsh-dot"
                aria-selected={i === index}
                aria-current={i === index ? "true" : undefined}
                aria-label={d.title + " " + d.subtitle}
                onClick={() => go(i)}
              >
                <i />
              </button>
            ))}
          </div>

          <div
            className="dsh-plates"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipe.current = null)}
          >
            {dishes.map((d, i) => {
              const isBroken = !!brokenImages[i];
              return (
                <div
                  key={i}
                  ref={(el) => {
                    orbits.current[i] = el;
                  }}
                  className="dsh-orbit"
                  aria-hidden={i !== index}
                >
                  <div className="dsh-plate-frame">
                    <div
                      className="dsh-plate-inner"
                      style={{
                        background: `radial-gradient(circle at 35% 30%, #fffdf9, color-mix(in oklab, ${d.accent} 28%, #f1ede7))`,
                      }}
                    >
                      {!isBroken ? (
                        <img
                          src={d.image}
                          alt={d.alt ?? d.title + " " + d.subtitle}
                          width={245}
                          height={245}
                          draggable={false}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [i]: true }))
                          }
                        />
                      ) : (
                        <div className="dsh-plate-fallback">
                          <span
                            style={{
                              fontFamily: "var(--font-headline)",
                              fontSize: "24px",
                              fontWeight: 600,
                              color: "var(--color-foreground)",
                              lineHeight: 1.1,
                            }}
                          >
                            {d.title} {d.subtitle}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-label)",
                              fontSize: "10px",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "var(--color-muted-foreground)",
                            }}
                          >
                            {d.kitchen ?? d.chef}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="dsh-head" aria-live="polite">
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  heads.current[i] = el;
                }}
                className="dsh-hd"
                aria-hidden={i !== index}
              >
                <p className="dsh-eye">{d.eyebrow ?? "#" + (i + 1) + " Most loved dish"}</p>
                <h2 style={{ margin: 0, font: "inherit" }}>
                  <span
                    className="dsh-t1"
                    style={{ fontSize: fitSize(d.title.length, 54, 330, 0.56) + "px" }}
                  >
                    {d.title}
                  </span>
                  <span
                    className="dsh-t2"
                    style={{ fontSize: fitSize(d.subtitle.length, 60, 320, 0.64) + "px" }}
                  >
                    {d.subtitle}
                  </span>
                </h2>
              </div>
            ))}
          </div>

          <div className="dsh-acts">
            <button
              type="button"
              className="dsh-btn"
              onClick={() => dish && onPlay?.(dish, index)}
            >
              <Play className="dsh-ico" fill="currentColor" aria-hidden="true" />
              {playLabel}
            </button>
            <button
              type="button"
              className="dsh-btn"
              onClick={() => dish && onOrder?.(dish, index)}
            >
              <UtensilsCrossed className="dsh-ico" aria-hidden="true" />
              {orderLabel}
            </button>
          </div>

          <div className="dsh-card">
            <div className="dsh-tabs" role="tablist" aria-label="Dish details">
              {["overview", "ingredients"].map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  className="dsh-btn dsh-tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                >
                  {t === "overview" ? "Overview" : "Ingredients"}
                </button>
              ))}
            </div>
            <div className="dsh-bodies">
              {dishes.map((d, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    bodies.current[i] = el;
                  }}
                  className="dsh-body"
                  aria-hidden={i !== index}
                >
                  <div className="dsh-rate">
                    <div className="dsh-badge" style={{ background: d.accent }}>
                      <Star aria-hidden="true" />
                    </div>
                    <span
                      className="dsh-num"
                      aria-label={"Rated " + d.rating.toFixed(1) + " out of 5"}
                    >
                      {d.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="dsh-chef">{d.chef}</p>
                  <p className="dsh-kit">{d.kitchen ?? "\u00a0"}</p>
                  {tab === "overview" || !d.ingredients?.length ? (
                    <p className="dsh-desc">{d.description}</p>
                  ) : (
                    <ul className="dsh-ing">
                      {d.ingredients.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                  <div className="dsh-react">
                    <button
                      type="button"
                      className="dsh-btn dsh-like"
                      aria-pressed={!!liked[i]}
                      tabIndex={i === index ? 0 : -1}
                      onClick={() => {
                        setLiked((s) => ({ ...s, [i]: !s[i] }));
                        setDisliked((s) => ({ ...s, [i]: false }));
                      }}
                    >
                      <ThumbsUp className="dsh-ico" aria-hidden="true" />
                      {d.likes + (liked[i] ? 1 : 0)} likes
                    </button>
                    <button
                      type="button"
                      className="dsh-btn dsh-meh"
                      aria-pressed={!!disliked[i]}
                      aria-label="Not for me"
                      tabIndex={i === index ? 0 : -1}
                      onClick={() => {
                        setDisliked((s) => ({ ...s, [i]: !s[i] }));
                        setLiked((s) => ({ ...s, [i]: false }));
                      }}
                    >
                      <ThumbsDown className="dsh-ico" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dsh-strip">
            <button
              type="button"
              className="dsh-btn dsh-arrow"
              aria-label="Previous dish"
              onClick={() => step(-1)}
            >
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M11 0v16L0 8z" />
              </svg>
            </button>
            <div className="dsh-win">
              <div className="dsh-track" style={{ transform: "translateX(" + -start * ITEM + "px)" }}>
                {dishes.map((d, i) => {
                  const isBroken = !!brokenImages[i];
                  return (
                    <div key={i} className="dsh-th">
                      <button
                        type="button"
                        className="dsh-btn"
                        aria-current={i === index ? "true" : undefined}
                        onClick={() => go(i)}
                      >
                        <div className="dsh-plate-sm">
                          {!isBroken ? (
                            <img
                              src={d.image}
                              alt=""
                              width={56}
                              height={56}
                              draggable={false}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [i]: true }))
                              }
                            />
                          ) : (
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "9999px",
                                display: "grid",
                                placeItems: "center",
                                background: d.accent,
                                fontSize: "13px",
                                fontWeight: 700,
                                color: "#24140D",
                              }}
                            >
                              {d.title.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <span>{d.label ?? d.title + " " + d.subtitle}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              type="button"
              className="dsh-btn dsh-arrow"
              aria-label="Next dish"
              onClick={() => step(1)}
            >
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M1 0v16l11-8z" />
              </svg>
            </button>
          </div>
        </div>
        <p className="dsh-sr" aria-live="polite">
          {dish ? "Dish " + (index + 1) + " of " + n + ": " + dish.title + " " + dish.subtitle : ""}
        </p>
      </div>
    </div>
  );
}

export default DishOrbitCarousel;
