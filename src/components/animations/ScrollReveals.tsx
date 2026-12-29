"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useMotion } from "@/hooks/use-motion";

// Keep content visible before hydration. One observer owns the entrances on
// the active route. Story steps have their own reversible scroll timeline.
const targets = [
  "main small .number-window",
  "main section h2",
  "main section p",
  "main section .photo",
  "main section .btn",
  "main section .text-link",
  "main .panel",
  "main .roles article",
  "main .topic",
  "main .accordion details",
  "main address",
  "#location figure",
  ".journey .strip",
  "#life .strip",
  "#in-the-field .strip",
  "footer .footer-grid > *",
  "footer .legal",
].join(",");

export default function ScrollReveals() {
  const path = usePathname();
  const motion = useMotion();
  useEffect(() => {
    if (!motion) return;
    const animations = new Set<Animation>();
    let disposed = false;
    function enter(el: Element, delay: number) {
      const reel = el.querySelector<HTMLElement>("[data-count]");
      const mask = el.matches(".photo,figure,.strip");
      const subtle = el.matches("p,.btn,.text-link,address");
      const animation = reel
        ? reel.animate(
            [
              { transform: "translateY(0)" },
              { transform: reel.style.transform },
            ],
            { duration: 760, easing: "steps(" + reel.dataset.count + ", end)" },
          )
        : el.animate(
            mask
              ? [
                  { clipPath: "inset(0 0 100% 0)", opacity: 0.45 },
                  { clipPath: "inset(0 0 0% 0)", opacity: 1 },
                ]
              : [
                  { opacity: 0, translate: subtle ? "0 14px" : "0 32px" },
                  { opacity: 1, translate: "0 0" },
                ],
            {
              duration: mask ? 840 : subtle ? 640 : 760,
              delay,
              easing: "cubic-bezier(.18,.76,.22,1)",
              fill: "backwards",
            },
          );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }
    const observer = new IntersectionObserver((entries) => {
      if (disposed) return;
      let stagger = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (el.matches(":focus-within")) continue;
        const words = el.querySelectorAll("[data-word]");
        if (words.length) words.forEach((word, i) => enter(word, i * 95));
        else enter(el, Math.min(240, stagger * 75));
        stagger++;
      }
    });
    for (const el of document.querySelectorAll(targets)) {
      if (
        el.closest(
          ".stories,.track,.panel .photo,.roles article > *,details p,.globe,[role=status],.stage,.hero-text,.people-hero,.farm-hero,form .note",
        )
      )
        continue;
      if (el.getClientRects().length) observer.observe(el);
    }
    return () => {
      disposed = true;
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    };
  }, [motion, path]);
  return null;
}
