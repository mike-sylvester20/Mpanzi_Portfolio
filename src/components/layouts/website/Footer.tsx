import Link from "next/link";
import { links, address } from "@/config/site";
export default function Footer() {
  return (
    <footer className="forest">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h3>Mpanzi Agrico</h3>
            <p>{address}</p>
          </div>
          <div>
            <small>Company</small>
            {[0, 1, 3, 5].map((i) => (
              <Link key={i} href={links[i][1]}>
                {i === 5 ? "Contact Us" : links[i][0]}
              </Link>
            ))}
          </div>
          <div>
            <small>Activities</small>
            {[
              "Crop Production",
              "Livestock Farming",
              "Agricultural Operations",
            ].map((v, i) => (
              <Link key={v} href={"/#area-" + i}>
                {v}
              </Link>
            ))}
            <Link href="/#insights">Insights</Link>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
        <div className="legal">
          © 2026 Mpanzi Agrico. All rights reserved.{" "}
          <span>Illustrative imagery for design review.</span>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1000 205" className="wordmark">
          <text x="0" y="193" textLength="1000" lengthAdjust="spacingAndGlyphs">
            MPANZI
          </text>
        </svg>
      </div>
    </footer>
  );
}
