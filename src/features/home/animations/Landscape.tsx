"use client";
import { useEffect, useRef } from "react";
import { useMotion } from "@/hooks/use-motion";
import { usePathname } from "next/navigation";
import { plant } from "./grass";
export default function Landscape() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const running = useRef(false);
  const refresh = useRef(() => {});
  const path = usePathname();
  const motion = useMotion();

  useEffect(() => {
    const node = canvas.current!;
    const visible = new Set<Element>();
    let disposed = false;
    let draw = plant(node),
      frame = 0,
      last = 0;
    draw(elapsed.current);
    function render(now: number) {
      if (now - last >= 1000 / (innerWidth <= 760 ? 16 : 20) - 1) {
        elapsed.current += Math.min(80, now - last) / 1000;
        last = now;
        draw(elapsed.current);
      }
      frame = requestAnimationFrame(render);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!disposed && running.current && visible.size && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(render);
      }
    }
    let width = innerWidth,
      height = innerHeight;
    function resize() {
      if (width === innerWidth && Math.abs(height - innerHeight) < 130) return;
      width = innerWidth;
      height = innerHeight;
      draw = plant(node);
      draw(elapsed.current);
    }
    refresh.current = sync;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      sync();
    });
    document
      .querySelectorAll("[data-landscape]")
      .forEach((section) => observer.observe(section));
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("resize", resize);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [path]);
  useEffect(() => {
    running.current = motion;
    refresh.current();
  }, [motion]);
  return (
    <>
      <div className="landscape" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
    </>
  );
}
