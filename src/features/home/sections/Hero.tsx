import { areas } from "@/features/activities/content";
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
              <em>Growing</em> the <span className="future">future.</span>
            </span>
          </h1>
          <p>
            Discover Mpanzi Agrico and our journey through agriculture,
            livestock and crop production in Tanzania.
          </p>
          <div className="actions">
            <Link className="btn" href="/activities">
              Explore our activities
            </Link>
            <Link className="btn glass" href="/about">
              Discover Mpanzi
            </Link>
          </div>
        </div>
        <div className="panels">
          <Link className="scroll-hint" href="#intro">
            ↓ &nbsp; Scroll to explore
          </Link>
          {areas.map(({ title, image, id }, i) => (
            <Link
              className="panel glass"
              href={"/activities#" + id}
              key={title}
            >
              <div className="photo">
                <Photo name={image} compact />
              </div>
              <div>
                <b>0{i + 1}</b>
                <span>{title}</span>
                <span>{["Crops", "Livestock", "Operations"][i]}</span>
                <Arrow />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
