"use client";
import { useRef, useEffect } from "react";
import { allowMotion } from "@/hooks/use-motion";
export default function Counter({
  total,
  label,
}: {
  total: number;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current!;
    if (!allowMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function update(now: number) {
        const t = !allowMotion() ? 1 : Math.min(1, (now - start) / 850);
        node.textContent = String(Math.floor(total * t)).padStart(2, "0");
        if (t < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [total]);
  return (
    <span className="count">
      <span className="sr-only">{total}</span>
      <span ref={ref} aria-hidden="true">
        0{total}
      </span>{" "}
      {label}
    </span>
  );
}
