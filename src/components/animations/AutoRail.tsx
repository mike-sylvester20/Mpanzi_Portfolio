"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";
export default function AutoRail({
  children,
  label,
  speed = 30,
}: {
  children: ReactNode;
  label: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const resume = useRef(0);
  const position = useRef(0);
  const length = useRef(0);
  const motion = useMotion();
  function move(by: number) {
    const w = length.current;
    const track = ref.current;
    if (!w || !track) return;
    position.current = (((position.current + by) % w) + w) % w;
    track.style.transform = "translate3d(" + -position.current + "px,0,0)";
  }
  useEffect(() => {
    const track = ref.current!,
      group = track.firstElementChild!;
    let frame = 0,
      last = 0,
      visible = false,
      disposed = false;
    function tick(time: number) {
      if (disposed || ref.current !== track) return;
      if (time >= resume.current && drag.current === null)
        move((Math.max(0, time - last) * speed) / 1000);
      last = time;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!disposed && visible && motion && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const size = new ResizeObserver(() => {
      length.current = group.getBoundingClientRect().width;
      move(0);
    });
    size.observe(group);
    const observer = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { rootMargin: "80px" },
    );
    observer.observe(track.parentElement!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      disposed = true;
      drag.current = null;
      size.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [motion, speed]);
  return (
    <div
      className="strip"
      tabIndex={0}
      role="region"
      aria-label={label + ". Use left and right arrow keys to browse."}
      onPointerDown={(e) => {
        drag.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (drag.current !== null) {
          move(drag.current - e.clientX);
          drag.current = e.clientX;
        }
      }}
      onLostPointerCapture={() => {
        drag.current = null;
        resume.current = performance.now() + 2200;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(
            (e.key === "ArrowLeft" ? -1 : 1) * Math.min(340, innerWidth * 0.65),
          );
          resume.current = performance.now() + 3500;
        }
      }}
    >
      <div className="track" ref={ref}>
        {[0, 1, 2].map((i) => (
          <div key={i} aria-hidden={i > 0} inert={i > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
