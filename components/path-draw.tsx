"use client";

import { useEffect } from "react";

export function PathDraw() {
  useEffect(() => {
    const wrapEl = document.querySelector<HTMLElement>(".mw-deco-wrap");
    if (!wrapEl) return;
    const wrap = wrapEl;

    const paths = Array.from(wrap.querySelectorAll<SVGPathElement>(".mw-deco-line"));
    const segments = Array.from(
      wrap.querySelectorAll<SVGPathElement>(".mw-deco-segment-glow"),
    );
    const origin = document.querySelector<HTMLElement>(".mw-path-origin");
    const pathEnd = document.querySelector<HTMLElement>(".mw-path-end");
    const heroShell = document.querySelector<HTMLElement>(".mw-hero-shell");
    const teamShell = document.querySelector<HTMLElement>(".mw-team-shell");
    const pricingShell = document.querySelector<HTMLElement>(".mw-pricing-shell");
    if (!paths.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const breakpoint = window.matchMedia("(max-width: 900px)");

    const DROP = 50;
    const CYCLE_MS = 3000;
    const HIGHLIGHT_HALF = 36;

    const SECTION_ANCHORS = [
      { sel: ".mw-team-shell .mw-path-anchor--team-bottom" },
      { sel: ".mw-review-row--about .mw-about-card .mw-path-anchor--top", inside: true },
      { sel: ".mw-review-row--about .mw-about-card .mw-path-anchor--bottom" },
      { sel: ".mw-flow-block--center .mw-about-card .mw-path-anchor--top", inside: true },
      { sel: ".mw-flow-block--center .mw-about-card .mw-path-anchor--bottom" },
      { sel: ".mw-review-row--why .mw-about-card .mw-path-anchor--top", inside: true },
      { sel: ".mw-review-row--why .mw-about-card .mw-path-anchor--bottom" },
    ];

    let active: SVGPathElement | null = null;
    let len = 0;
    let startTime = 0;
    let animating = false;
    let rafId: number | null = null;
    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;

    function activePath() {
      for (const path of paths) {
        if (getComputedStyle(path).display !== "none") return path;
      }
      return paths[0];
    }

    function pathForSegment(seg: SVGPathElement) {
      const isMobile = seg.classList.contains("mw-deco-segment-glow-mobile");
      for (const path of paths) {
        const mobile = path.classList.contains("mw-deco-line-mobile");
        if (isMobile === mobile) return path;
      }
      return paths[0];
    }

    function clamp01(v: number) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }

    function fmt(n: number) {
      return n.toFixed(2);
    }

    function toViewBox(px: number, py: number) {
      const wrapRect = wrap.getBoundingClientRect();
      if (wrapRect.width <= 0 || wrapRect.height <= 0) {
        return { x: px, y: py };
      }
      return {
        x: (px / wrapRect.width) * 100,
        y: (py / wrapRect.height) * 1000,
      };
    }

    function originCoords() {
      const wrapRect = wrap.getBoundingClientRect();
      if (!origin || wrapRect.width <= 0 || wrapRect.height <= 0) {
        return { x: 50, y: 200 };
      }
      const oRect = origin.getBoundingClientRect();
      const px = oRect.left + oRect.width / 2 - wrapRect.left;
      const py = oRect.top + oRect.height / 2 - wrapRect.top;
      return toViewBox(px, py);
    }

    function endCoords() {
      const wrapRect = wrap.getBoundingClientRect();
      if (!pathEnd || wrapRect.width <= 0 || wrapRect.height <= 0) {
        return { x: 50, y: 980 };
      }
      const eRect = pathEnd.getBoundingClientRect();
      const px = eRect.left + eRect.width / 2 - wrapRect.left;
      const py = eRect.top + eRect.height / 2 - wrapRect.top;
      return toViewBox(px, py);
    }

    function anchorCoords(el: Element) {
      const wrapRect = wrap.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const px = rect.left + rect.width / 2 - wrapRect.left;
      const py = rect.top + rect.height / 2 - wrapRect.top;
      return toViewBox(px, py);
    }

    function collectAnchorPoints(defs: { sel: string; inside?: boolean }[]) {
      const points: { x: number; y: number; inside: boolean }[] = [];
      for (const def of defs) {
        const el = wrap.querySelector(def.sel);
        if (!el) continue;
        const p = anchorCoords(el);
        points.push({ ...p, inside: !!def.inside });
      }
      return points;
    }

    function linkTo(
      p0: { x: number; y: number; inside?: boolean },
      p1: { x: number; y: number },
    ) {
      const dy = p1.y - p0.y;
      const dx = p1.x - p0.x;
      if (Math.abs(dy) < 1) {
        return " L " + fmt(p1.x) + " " + fmt(p1.y);
      }
      let tx = 0;
      if (!p0.inside) {
        const lean = Math.abs(dx) / Math.abs(dy);
        tx = dx * Math.min(0.28, lean * 0.2);
      }
      return (
        " C " +
        fmt(p0.x + tx) +
        " " +
        fmt(p0.y + dy * 0.5) +
        ", " +
        fmt(p1.x) +
        " " +
        fmt(p1.y - dy * 0.5) +
        ", " +
        fmt(p1.x) +
        " " +
        fmt(p1.y)
      );
    }

    function pathD() {
      const o = originCoords();
      const e = endCoords();
      const join = { x: o.x, y: o.y + DROP };
      const points = collectAnchorPoints(SECTION_ANCHORS);

      let d =
        "M " + fmt(o.x) + " " + fmt(o.y) + " L " + fmt(join.x) + " " + fmt(join.y);

      if (!points.length) return d + linkTo(join, e);

      d += linkTo(join, points[0]);
      for (let i = 0; i < points.length - 1; i++) {
        d += linkTo(points[i], points[i + 1]);
      }
      return d + linkTo(points[points.length - 1], e);
    }

    function buildPaths() {
      const d = pathD();
      for (let i = 0; i < paths.length; i++) {
        paths[i].setAttribute("d", d);
        if (segments[i]) segments[i].setAttribute("d", d);
      }
    }

    function updateSegmentGlow(atLen: number) {
      for (const seg of segments) {
        if (getComputedStyle(seg).display === "none") continue;
        if (reduceMotion.matches) {
          seg.style.opacity = "0";
          continue;
        }
        const base = pathForSegment(seg);
        const total = base.getTotalLength();
        const dash = Math.min(HIGHLIGHT_HALF * 2, total);
        const gap = Math.max(total - dash, 0.01);
        seg.style.opacity = "0.85";
        seg.style.strokeDasharray = dash + " " + gap;
        seg.style.strokeDashoffset = String(-(atLen - dash / 2));
      }
    }

    function progressAt(now: number) {
      if (reduceMotion.matches) return 0;
      return ((now - startTime) % CYCLE_MS) / CYCLE_MS;
    }

    function renderAtProgress(p: number) {
      if (!active) return;
      const travel = Math.max(0, len - 2 * HIGHLIGHT_HALF);
      const atLen = HIGHLIGHT_HALF + clamp01(p) * travel;
      updateSegmentGlow(atLen);
    }

    function tick(now: number) {
      if (!animating) return;
      rafId = requestAnimationFrame(tick);
      renderAtProgress(progressAt(now));
    }

    function setup() {
      buildPaths();
      active = activePath();
      len = active.getTotalLength();
      renderAtProgress(reduceMotion.matches ? 0 : progressAt(performance.now()));
    }

    function startAnim() {
      if (animating) return;
      animating = true;
      startTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function stopAnim() {
      animating = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function onLayoutChange() {
      stopAnim();
      setup();
      startTime = performance.now();
      if (wrap.getBoundingClientRect().height > 0) {
        const rect = wrap.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < vh && rect.bottom > 0) startAnim();
      }
    }

    function bindMedia(mql: MediaQueryList, handler: () => void) {
      if (mql.addEventListener) mql.addEventListener("change", handler);
      else mql.addListener(handler);
    }

    function unbindMedia(mql: MediaQueryList, handler: () => void) {
      if (mql.removeEventListener) mql.removeEventListener("change", handler);
      else mql.removeListener(handler);
    }

    setup();
    startTime = performance.now();

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) startAnim();
          else stopAnim();
        }
      });
      io.observe(wrap);
    } else {
      startAnim();
    }

    window.addEventListener("resize", onLayoutChange, { passive: true });

    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(onLayoutChange);
      ro.observe(wrap);
      if (heroShell) ro.observe(heroShell);
      if (teamShell) ro.observe(teamShell);
      if (pricingShell) ro.observe(pricingShell);
      const aboutCards = wrap.querySelectorAll(
        ".mw-review-row--about .mw-about-card, " +
          ".mw-flow-block--center .mw-about-card, " +
          ".mw-review-row--why .mw-about-card",
      );
      for (const card of aboutCards) {
        ro.observe(card);
      }
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(onLayoutChange);
    }

    window.addEventListener("load", onLayoutChange);
    bindMedia(breakpoint, onLayoutChange);
    bindMedia(reduceMotion, onLayoutChange);

    return () => {
      stopAnim();
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener("resize", onLayoutChange);
      window.removeEventListener("load", onLayoutChange);
      unbindMedia(breakpoint, onLayoutChange);
      unbindMedia(reduceMotion, onLayoutChange);
    };
  }, []);

  return null;
}
