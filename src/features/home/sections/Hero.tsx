import Link from "next/link";
import { Photo, Arrow } from "@/components/shared/Editorial";
export default function Hero() {
  return (
    <section className="hero" data-landscape>
      <div className="wrap">
        <div className="hero-text">
          <small className="glass">Agriculture • Tanzania</small>
          <h1>
            <span>Rooted in nature.</span>{" "}
            <span>
              <em>Growing</em> the future.
            </span>
          </h1>
          <p>
            Discover Mpanzi Agrico and our journey through agriculture,
            livestock and crop production in Tanzania.
          </p>
          <div className="actions">
            <a className="btn" href="#activities">
              Explore our activities
            </a>
            <Link className="btn glass" href="/about">
              Discover Mpanzi
            </Link>
          </div>
        </div>
        <div className="panels">
          <a className="scroll-hint" href="#intro">
            ↓ &nbsp; Scroll to explore
          </a>
          {[
            ["Crop Production", "Crops", "agriculture/crops", "#area-0"],
            ["Livestock Farming", "Livestock", "livestock/cattle", "#area-1"],
            ["Farm Life", "Farm Life", "team/field", "#life"],
          ].map(([title, short, img, target], i) => (
            <a className="panel glass" href={target} key={title}>
              <div className="photo">
                <Photo name={img} priority />
              </div>
              <div>
                <b>0{i + 1}</b>
                <span>{title}</span>
                <span>{short}</span>
                <Arrow />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
