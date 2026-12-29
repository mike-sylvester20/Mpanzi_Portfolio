import AutoRail from "@/components/animations/AutoRail";
import { Photo } from "@/components/shared/Editorial";
const slides = [
  ["home/meadow", "Dawn across the fields"],
  ["agriculture/soil", "Soil preparation & seedling care"],
  ["livestock/cattle", "Morning pasture rotation"],
  ["team/learning", "Field team collaboration"],
  ["agriculture/tractor", "Field operations & equipment"],
];
export default function Gallery() {
  return (
    <section className="forest pad" id="life">
      <div className="wrap">
        <small>04 / Life at Mpanzi</small>
        <h2>
          Moments from <em>the field</em>.
        </h2>
      </div>
      <AutoRail label="Field gallery">
        {slides.map(([img, title], i) => (
          <figure key={img}>
            <div className="photo">
              <Photo name={img} />
            </div>
            <figcaption>
              0{i + 1} — {title}
            </figcaption>
          </figure>
        ))}
      </AutoRail>
    </section>
  );
}
