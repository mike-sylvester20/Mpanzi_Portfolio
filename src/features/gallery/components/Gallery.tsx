import AutoRail from "@/components/animations/AutoRail";
import { Photo } from "@/components/shared/Editorial";
const slides = [
  ["home/meadow", "Dawn across the fields"],
  ["agriculture/soil", "Soil preparation & seedling care"],
  ["livestock/cattle", "Morning pasture rotation"],
  ["team/learning", "Field team collaboration"],
  ["agriculture/tractor", "Field operations & equipment"],
];
const details = [
  ["agriculture/drip", "Water at the roots"],
  ["agriculture/crops", "Young leaves"],
  ["livestock/cattle", "Grazing on pasture"],
  ["agriculture/soil", "Soil and seedlings"],
  ["team/field", "People in the field"],
];
export default function Gallery({ field = false }: { field?: boolean }) {
  return (
    <section className="forest pad" id={field ? "in-the-field" : "life"}>
      <div className="wrap">
        <small>{field ? "03 / Field notes" : "04 / Life at Mpanzi"}</small>
        <h2>
          {field ? "In " : "Moments from "}
          <em>the field</em>.
        </h2>
      </div>
      <AutoRail label="Field gallery">
        {(field ? details : slides).map(([img, title], i) => (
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
