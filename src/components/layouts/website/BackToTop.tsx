"use client";
import { useEffect, useRef } from "react";
import { allowMotion } from "@/hooks/use-motion";
export function goToTop() {
  document.getElementById("top")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: allowMotion() ? "smooth" : "instant" });
}
export default function BackToTop({ hidden }: { hidden: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = ref.current!;
    function check() {
      button.hidden = scrollY < innerHeight * 0.9;
      if (button.hidden) return;
      const rect = button.getBoundingClientRect();
      const overlap = Array.from(
        document.querySelectorAll(
          "form input, form textarea, form select, form button, .globe-controls,summary",
        ),
      ).some((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.right > rect.left && r.bottom >= rect.top && r.top <= rect.bottom
        );
      });
      button.style.visibility = overlap ? "hidden" : "visible";
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return (
    <button
      ref={ref}
      className="back-top round"
      aria-label="Back to top"
      style={{ display: hidden ? "none" : undefined }}
      onClick={goToTop}
    >
      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        aria-hidden="true"
      >
        <path d="M12 21V3M4 11l8-8 8 8" />
      </svg>
    </button>
  );
}
