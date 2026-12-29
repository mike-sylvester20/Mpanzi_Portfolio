"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { links, address } from "@/config/site";
import { Arrow } from "@/components/shared/Editorial";
import { useMotion, setMotion } from "@/hooks/use-motion";
import BackToTop from "./BackToTop";

export default function Header() {
  const path = usePathname(),
    motion = useMotion();
  const modal = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const previousPath = useRef(path);
  useEffect(() => {
    if (previousPath.current !== path) modal.current?.hidePopover();
    previousPath.current = path;
  }, [path]);
  useEffect(() => {
    const menu = modal.current!;
    const sync = () => {
      const visible = menu.matches(":popover-open");
      setOpen(visible);
      if (visible) menu.querySelector("button")?.focus({ preventScroll: true });
      else if (
        menu.contains(document.activeElement) ||
        document.activeElement === document.body
      )
        trigger.current?.focus({ preventScroll: true });
    };
    if (menu.matches(":popover-open")) sync();
    menu.addEventListener("toggle", sync);
    const close = () => menu.hidePopover();

    const navigation = (window as Window & { navigation?: EventTarget })
      .navigation;
    navigation?.addEventListener("navigate", close);
    const wide = matchMedia("(min-width:991px)");
    wide.addEventListener("change", close);
    // Capture Back before the App Router handles history changes.
    window.addEventListener("popstate", close, true);
    window.addEventListener("hashchange", close);
    return () => {
      navigation?.removeEventListener("navigate", close);
      menu.removeEventListener("toggle", sync);
      wide.removeEventListener("change", close);
      window.removeEventListener("popstate", close, true);
      window.removeEventListener("hashchange", close);
    };
  }, []);
  const nav = links.map(([title, url]) => (
    <Link
      key={url}
      href={url}
      aria-current={path === url ? "page" : undefined}
      onClick={() => modal.current?.hidePopover()}
    >
      {title}
      {url === "/contact" && <Arrow />}
    </Link>
  ));
  const setting = (
    <button
      type="button"
      className="motion-setting"
      onClick={() => setMotion(!motion)}
    >
      {motion ? "Pause motion" : "Resume motion"}
    </button>
  );
  return (
    <>
      <header className="floating">
        <div className="wrap bar">
          <Link className="brand glass" href="/">
            <svg
              width="25"
              height="25"
              viewBox="0 0 32 32"
              fill="none"
              stroke="var(--lime)"
              strokeLinecap="round"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path d="M16 4C10.5 4 6 8.5 6 14C6 21 16 28 16 28S26 21 26 14C26 8.5 21.5 4 16 4ZM16 9V23M16 14Q13 14 11 11.5M16 17Q19 17 21 14.5" />
            </svg>
            Mpanzi Agrico
          </Link>
          <nav aria-label="Primary" className="desktop-nav glass">
            {nav.slice(0, -1)}
            {setting}
          </nav>
          <Link href="/contact" className="btn nav-cta">
            Get in Touch <Arrow />
          </Link>
          <button
            ref={trigger}
            className="round menu"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="drawer"
            aria-haspopup="dialog"
            popoverTarget="drawer"
            popoverTargetAction="show"
          >
            <svg
              width="20"
              height="20"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M1 6h18M1 13h18" />
            </svg>
          </button>
        </div>
      </header>
      <dialog
        popover="auto"
        aria-modal="true"
        id="drawer"
        ref={modal}
        aria-label="Site menu"
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const controls =
            e.currentTarget.querySelectorAll<HTMLElement>("button,a");
          const first = controls[0],
            last = controls[controls.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <div className="bar">
          <small>Navigation</small>
          <button
            className="round"
            aria-label="Close navigation"
            popoverTarget="drawer"
            popoverTargetAction="hide"
          >
            ×
          </button>
        </div>
        <nav>{nav}</nav>
        <div>
          {setting}
          <p>{address}</p>
        </div>
      </dialog>
      <BackToTop hidden={open} />
    </>
  );
}
