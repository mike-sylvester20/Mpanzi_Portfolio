import Link from "next/link";
import Hero from "@/features/home/sections/Hero";
import { Photo, Arrow } from "@/components/shared/Editorial";
import Activities from "@/features/activities/components/Activities";
import Approach from "@/features/home/sections/Approach";
import Gallery from "@/features/gallery/components/Gallery";
import Updates from "@/features/home/sections/Updates";
export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="paper pad" id="intro">
        <div className="wrap split">
          <div>
            <small>01 / Introduction</small>
            <h2>
              <span data-word>Agriculture</span> <span data-word>is</span>{" "}
              <span data-word>where</span>{" "}
              <em>
                <span data-word>our</span> <span data-word>story</span>
              </em>{" "}
              <span data-word>begins.</span>
            </h2>
            <p>
              Mpanzi Agrico is a Tanzanian agribusiness rooted in Mkuranga. We
              bring crop cultivation and livestock care together, pairing
              respect for the land with practical planning for each season.
            </p>
            <Link className="text-link" href="/about">
              Discover Our Story <Arrow />
            </Link>
          </div>
          <div className="diptych">
            <div className="photo">
              <Photo
                name="agriculture/soil"
                alt="Hands cradling soil and a seedling"
              />
            </div>
            <div className="photo">
              <Photo name="agriculture/crops" alt="Rows of young crops" />
            </div>
          </div>
        </div>
      </section>
      <div className="opening" data-landscape />
      <Activities />
      <Approach />
      <Gallery />
      <Updates />
    </>
  );
}
