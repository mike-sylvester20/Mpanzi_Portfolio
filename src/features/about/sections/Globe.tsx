"use client";
import { useEffect, useRef, useState } from "react";
import District from "@/components/shared/District";
import { locationData as site } from "@/config/site";
import { useMotion } from "@/hooks/use-motion";
import type { GlobeController } from "./projection";
export default function Globe() {
  const root = useRef<HTMLDivElement>(null),
    svg = useRef<SVGSVGElement>(null);
  const view = useRef<GlobeController | null>(null);
  const [detail, setDetail] = useState(false);
  const [ready, setReady] = useState(false);
  const motion = useMotion();
  useEffect(() => {
    const node = svg.current!;
    let dead = false;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observer.disconnect();
        Promise.all([
          import("./projection"),
          fetch("/geography/world.json").then((r) => r.json()),
        ])
          .then(([module, data]) => {
            if (dead) return;
            view.current = module.mount(node, data, setDetail);
            setReady(true);
          })
          .catch(() => node.classList.remove("loaded"));
      },
      { rootMargin: "200px" },
    );
    observer.observe(root.current!);
    return () => {
      dead = true;
      observer.disconnect();
      view.current?.dispose();
      view.current = null;
    };
  }, []);
  useEffect(() => {
    if (!motion) view.current?.finish();
  }, [motion]);
  return (
    <div className="globe" ref={root}>
      <div
        className="world"
        tabIndex={0}
        role="group"
        aria-label="Explore the globe. Arrow keys rotate, plus and minus zoom, Enter focuses Tanzania and Escape resets."
        onKeyDown={(e) => {
          if (view.current?.key(e.key)) e.preventDefault();
        }}
      >
        <div className="sphere" hidden={detail}>
          <div className="ocean" />
          <svg
            ref={svg}
            viewBox="0 0 600 600"
            aria-label="Globe with Tanzania highlighted"
            role="img"
          >
            <path fill="#91ae88" stroke="#234a39" strokeWidth=".9" />
            <path fill="none" stroke="#bcddbb" opacity=".24" />
            <path className="tanzania" fill="var(--lime)" />
            <path
              className="annotation"
              fill="none"
              stroke="var(--lime)"
              strokeWidth="1.7"
            />
            <text className="annotation" fill="var(--lime)" fontSize="21">
              Tanzania
            </text>
          </svg>
          <div className="fallback">
            <svg viewBox="0 0 600 600" aria-hidden="true">
              <path d="M324 352l45 42h60" stroke="var(--lime)" fill="none" />
              <text x="366" y="420" fill="var(--lime)" fontSize="21">
                Tanzania
              </text>
            </svg>
          </div>
        </div>
        {detail && (
          <div className="local-view">
            <District />
            <h3>{site.village}</h3>
            <p>
              {site.district} District, {site.region}, {site.country}. District
              extent only. Exact location unconfirmed.
            </p>
          </div>
        )}
      </div>
      <div className="globe-controls">
        {ready && (
          <>
            <button
              className="round glass"
              aria-label="Zoom out"
              onClick={() => view.current?.key("-")}
            >
              −
            </button>
            <button
              className="round glass"
              aria-label="Zoom in"
              disabled={detail}
              onClick={() => view.current?.key("+")}
            >
              +
            </button>
          </>
        )}
        <button
          className="glass"
          disabled={detail}
          onClick={() =>
            view.current ? view.current.key("Enter") : setDetail(true)
          }
        >
          Focus Tanzania
        </button>
        <button
          className="glass"
          onClick={() =>
            view.current ? view.current.key("Escape") : setDetail(false)
          }
        >
          Reset view
        </button>
      </div>
      <div className="world-label" aria-live="polite">
        {detail ? site.village : site.district + ", " + site.region}
      </div>
    </div>
  );
}
