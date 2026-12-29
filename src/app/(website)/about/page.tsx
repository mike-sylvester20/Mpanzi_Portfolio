import { SectionNumber } from "@/components/animations/Counter";
import Link from "next/link";
import { Arrow, Photo } from "@/components/shared/Editorial";
import Journey from "@/features/about/sections/Journey";
import Principles from "@/features/about/sections/Principles";
import Globe from "@/features/about/sections/Globe";
export const metadata = { title: "About Us — Mpanzi Agrico" };
const roles = [
  [
    "Farm leadership",
    "team/learning",
    "Planning for the land, the people who work it and local partnerships.",
  ],
  [
    "Agronomy & crops",
    "agriculture/soil",
    "Looking after soil health, crop selection and seasonal harvest planning.",
  ],
  [
    "Livestock care",
    "livestock/cattle",
    "Coordinating grazing, pasture upkeep and the wellbeing of the herd.",
  ],
];
export default function AboutPage() {
  return (
    <>
      <section className="people-hero" data-landscape>
        <Photo name="team/field" priority />
        <div className="wrap">
          <small>About Mpanzi Agrico</small>
          <h1>
            The people behind
            <br />
            <em>
              the <span className="growth">growth</span>
            </em>
            .
          </h1>
          <p>
            Rooted in Mkuranga, Coast Region, Mpanzi Agrico brings together
            Tanzanian agricultural expertise, patient land stewardship and
            careful planning.
          </p>
        </div>
      </section>
      <section className="paper pad">
        <div className="wrap split story">
          <div>
            <small>01 / Our story</small>
            <h2>
              From coastal soil to <em>lasting</em> enterprise.
            </h2>
            <div className="photo">
              <Photo
                name="agriculture/soil"
                alt="A seedling held in two hands"
              />
            </div>
          </div>
          <div>
            <p>
              Our roots are in Nyangunguti Village, Mkuranga District. Our
              purpose is to build a modern Tanzanian agribusiness that cares for
              the land and develops local agricultural skills.
            </p>
            <p>
              We aim to bring crop production and cattle husbandry together with
              careful water management and collaboration with our neighbours.
            </p>
            <div className="photo">
              <Photo
                name="about/coast"
                alt="An illustrative coastal farming landscape"
              />
            </div>
          </div>
        </div>
      </section>
      <Principles />
      <Journey />
      <section className="paper pad">
        <div className="wrap">
          <small>
            <SectionNumber value={6} /> / Our people
          </small>
          <h2>
            Stewards of <em>the land</em>.
          </h2>
          <div className="roles">
            {roles.map(([role, img, body]) => (
              <article key={role}>
                <div className="photo">
                  <Photo name={img} />
                </div>
                <h3>{role}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="forest pad location">
        <div className="wrap split">
          <div>
            <small>07 / Location</small>
            <h2>
              Grounded in <em>Mkuranga</em>.
            </h2>
            <p>
              Find us in Nyangunguti Village in Mkuranga District, south of Dar
              es Salaam on Tanzania’s coast.
            </p>
            <Link className="btn" href="/contact#location">
              Find Us <Arrow />
            </Link>
          </div>
          <Globe />
        </div>
      </section>
      <div className="opening" data-landscape />
      <section className="paper pad closing">
        <h2>
          Let’s grow <em>together</em>.
        </h2>
        <div className="actions">
          <Link className="btn" href="/#careers">
            Explore Careers
          </Link>
          <Link className="btn" href="/contact">
            Contact Us <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
