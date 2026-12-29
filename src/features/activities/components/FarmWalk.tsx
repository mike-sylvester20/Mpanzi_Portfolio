import { SectionNumber } from "@/components/animations/Counter";
import Link from "next/link";
import { Photo, Arrow } from "@/components/shared/Editorial";
import Gallery from "@/features/gallery/components/Gallery";
import Activities from "./Activities";
import { areas } from "../content";
export default function FarmWalk() {
  return (
    <>
      <section className="farm-hero" data-landscape>
        <div className="wrap">
          <div>
            <small>Our activities · Tanzania</small>
            <h1>
              <span>From the soil</span>{" "}
              <span>
                to the <em>pasture.</em>
              </span>
            </h1>
            <p>
              Follow the growing season through the fields, grazing land and
              daily work of a farm in Mkuranga.
            </p>
            <Link className="btn" href="#chapters">
              Explore the work ↓
            </Link>
          </div>
          <nav aria-label="Activity chapters">
            {areas.map((area, i) => (
              <Link key={area.id} href={"#" + area.id}>
                <b>0{i + 1}</b>
                {area.title}
                <span aria-hidden>↘</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <Activities full />
      <section className="paper pad connections">
        <div className="wrap">
          <small>02 / Shared resources</small>
          <div className="split">
            <h2>
              How the work <em>connects.</em>
            </h2>
            <p>
              Rainfall shapes both the planting calendar and the grass available
              for cattle. By looking at soil moisture and pasture together,
              people can plan where water and field work are needed most.
            </p>
          </div>
          <div className="photo">
            <Photo
              name="about/coast"
              alt="A patchwork of cultivated fields across the coastal landscape"
            />
          </div>
        </div>
      </section>
      <Gallery field />
      <section className="farm-close" data-landscape>
        <div className="wrap">
          <small>
            <SectionNumber value={4} /> / Get involved
          </small>
          <h2>
            Work with <em>Mpanzi.</em>
          </h2>
          <div className="actions">
            <Link className="btn" href="/contact?category=business">
              Partnership enquiries <Arrow />
            </Link>
            <Link className="btn glass" href="/contact?category=careers">
              Career enquiries <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
