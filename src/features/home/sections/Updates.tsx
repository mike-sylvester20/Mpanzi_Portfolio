import { SectionNumber } from "@/components/animations/Counter";
import Link from "next/link";
import Newsletter from "@/features/newsletter/components/Newsletter";
import { Arrow } from "@/components/shared/Editorial";
export default function Updates() {
  return (
    <>
      <section id="careers" data-landscape>
        <div className="wrap">
          <div className="callout">
            <small>
              <SectionNumber value={5} /> / Careers
            </small>
            <h2>
              Grow <em>with us</em>.
            </h2>
            <p>
              Interested in a career in agriculture? Tell us about the work
              you’d like to do at Mpanzi Agrico.
            </p>
            <Link href="/contact?category=careers" className="btn">
              Explore Careers <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section id="insights" className="pad forest">
        <div className="wrap split">
          <div>
            <small>06 / Insights &amp; updates</small>
            <h2>
              Notes from <em>Mkuranga.</em>
            </h2>
            {[
              [
                "Field update",
                "Preparing soil beds ahead of the coastal rains",
              ],
              ["Livestock", "Rotational grazing for pasture resilience"],
              [
                "Community",
                "Building long-term partnerships in Nyangunguti Village",
              ],
            ].map(([category, title]) => (
              <div className="topic" key={title}>
                <b>{category}</b>
                {title}
              </div>
            ))}
          </div>
          <Newsletter />
        </div>
      </section>
      <div className="opening" data-landscape />
    </>
  );
}
