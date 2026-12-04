"use client";

import { useEffect, useRef, useState } from "react";
import { createGalaxyRenderer } from "./render";
import s from "./GalaxyScene.module.css";

type Controls = { turn: (step: number) => void; toggle: () => void };

export default function GalaxyScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls | null>(null);
  const [interactive, setInteractive] = useState(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = surfaceRef.current;
    if (!canvas || !surface) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer = createGalaxyRenderer(canvas);
    let stopped = motion.matches;
    let visible = false;
    let angle = .38;
    let tilt = .63;
    let frame = 0;
    let lastTime = 0;
    let drag: { id: number; x: number; y: number } | null = null;

    function paint() {
      if (renderer) renderer.draw(angle, tilt);
      else {
        // Keep the prerendered spiral interactive on devices without WebGL.
        surface!.style.setProperty("--roll", Math.sin(angle - .38) * 10 + "deg");
        surface!.style.setProperty("--pitch", (tilt - .63) * 24 + "deg");
        surface!.style.setProperty("--yaw", Math.sin(angle - .38) * 13 + "deg");
      }
    }
    function tick(time: number) {
      angle += Math.min(time - (lastTime || time), 64) * .00011;
      lastTime = time;
      paint();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !document.hidden && !stopped && !drag) frame = requestAnimationFrame(tick);
    }
    function setMotion(value: boolean) {
      stopped = value;
      setPaused(value);
      sync();
    }
    function preferenceChanged() { setMotion(motion.matches); }
    function start(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      surface!.setPointerCapture(event.pointerId);
      sync();
    }
    function move(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      angle += (event.clientX - drag.x) * .009;
      tilt = Math.max(.24, Math.min(1.25, tilt + (event.clientY - drag.y) * .004));
      drag.x = event.clientX;
      drag.y = event.clientY;
      paint();
    }
    function end(event: PointerEvent) {
      if (drag?.id === event.pointerId) { drag = null; sync(); }
    }
    function lost(event: Event) {
      event.preventDefault();
      renderer = null;
      delete surface!.dataset.webgl;
      paint();
    }
    function restored() {
      renderer = createGalaxyRenderer(canvas!);
      if (renderer) surface!.dataset.webgl = "ready";
      paint();
    }

    controls.current = {
      turn(step) { angle += step; paint(); },
      toggle() { setMotion(!stopped); },
    };
    paint();
    if (renderer) surface.dataset.webgl = "ready";
    setPaused(stopped);
    setInteractive(true);
    const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const resize = new ResizeObserver(paint);
    viewport.observe(surface);
    resize.observe(surface);
    motion.addEventListener("change", preferenceChanged);
    document.addEventListener("visibilitychange", sync);
    surface.addEventListener("pointerdown", start);
    surface.addEventListener("pointermove", move);
    surface.addEventListener("lostpointercapture", end);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      controls.current = null;
      cancelAnimationFrame(frame);
      resize.disconnect();
      viewport.disconnect();
      motion.removeEventListener("change", preferenceChanged);
      document.removeEventListener("visibilitychange", sync);
      surface.removeEventListener("pointerdown", start);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("lostpointercapture", end);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      delete surface.dataset.webgl;
      renderer?.dispose();
    };
  }, []);

  return (
    <figure className={s.scene} aria-label="A spiral galaxy in WSTAR blue">
      <div className={s.surface} ref={surfaceRef} aria-hidden="true">
        <div className={s.poster} />
        <canvas ref={canvasRef} />
      </div>
      {interactive && (
        <figcaption className={s.controls}>
          <span>Drag to rotate</span>
          <div role="group" aria-label="Galaxy controls">
            <button type="button" aria-label="Rotate galaxy left" onClick={() => controls.current?.turn(-.4)}>←</button>
            <button type="button" aria-label={paused ? "Play galaxy rotation" : "Pause galaxy rotation"} onClick={() => controls.current?.toggle()}>
              <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">{paused ? <path d="M4 2.3 13 8l-9 5.7z" /> : <path d="M3.5 2.5h3v11h-3zm6 0h3v11h-3z" />}</svg>
            </button>
            <button type="button" aria-label="Rotate galaxy right" onClick={() => controls.current?.turn(.4)}>→</button>
          </div>
        </figcaption>
      )}
    </figure>
  );
}
