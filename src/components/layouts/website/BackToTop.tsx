"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { allowMotion } from "@/hooks/use-motion";
export function goToTop() {
  document.getElementById("top")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: allowMotion() ? "smooth" : "instant" });
}
export default function BackToTop({ hidden }: { hidden: boolean }) {
  const ref = useRef<HTMLButtonElement>(null),
    path = usePathname();
  useEffect(() => {
    const button = ref.current!;
    let observer: IntersectionObserver;
    const overlapping = new Set<Element>();
    function check() {
      const hide = scrollY < innerHeight * 0.9;
      if (hide !== button.hidden) button.hidden = hide;
    }
    function watch() {
      check();
      observer?.disconnect();
      overlapping.clear();
      const style = getComputedStyle(button),
        right = parseFloat(style.right) || 16,
        bottom = parseFloat(style.bottom) || 18;
      button.style.visibility = "visible";
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) overlapping.add(e.target);
            else overlapping.delete(e.target);
          }
          button.style.visibility = overlapping.size ? "hidden" : "visible";
        },
        {
          rootMargin: [
            bottom + 48 - innerHeight,
            -right,
            -bottom,
            right + 48 - innerWidth,
          ]
            .map((v) => Math.round(v) + "px")
            .join(" "),
        },
      );
      document
        .querySelectorAll(
          "form input,form textarea,form select,form button,.globe-controls,summary,.motion-setting",
        )
        .forEach((el) => observer.observe(el));
    }
    watch();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", watch);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", watch);
    };
  }, [path]);
  return (
    <button
      ref={ref}
      hidden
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
        aria-hidden
      >
        <path d="M12 21V3M4 11l8-8 8 8" />
      </svg>
    </button>
  );
}
