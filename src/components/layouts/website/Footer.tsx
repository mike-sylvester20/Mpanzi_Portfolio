"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links, address } from "@/config/site";
import { areas } from "@/features/activities/content";
import { useMotion, setMotion } from "@/hooks/use-motion";
import Brand from "./Brand";
export default function Footer() {
  const path = usePathname(),
    motion = useMotion();
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  return (
    <footer className="forest">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>{address}</p>
          </div>
          <div>
            <small>Company</small>
            {links.map(([title, url]) => (
              <Link
                key={url}
                href={url}
                aria-current={path === url ? "page" : undefined}
              >
                {title}
              </Link>
            ))}
          </div>
          <div>
            <small>Activities</small>
            {areas.map((a) => (
              <Link key={a.id} href={"/activities#" + a.id}>
                {a.title}
              </Link>
            ))}
          </div>
          <Link href="#top">Back to top ↑</Link>
        </div>
        <div className="legal">
          <span>© 2026 Mpanzi Agrico. All rights reserved.</span>
          <span>Illustrative imagery for design review.</span>
          <label className="motion-setting">
            <input
              type="checkbox"
              checked={!motion}
              onChange={(e) => setMotion(!e.target.checked)}
            />{" "}
            Reduce motion
          </label>
        </div>
      </div>
    </footer>
  );
}
