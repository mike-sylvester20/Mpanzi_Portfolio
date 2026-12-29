import ReadingStory from "@/components/shared/ReadingStory";
const principles = [
  [
    "Responsible agriculture",
    "Balance productive yields with patient, long-term soil care.",
    "agriculture/soil",
  ],
  [
    "Animal welfare",
    "Prioritise calm handling, open pasture access and attentive herd care.",
    "livestock/cattle",
  ],
  [
    "Environmental responsibility",
    "Protect local watersheds, native shade trees and coastal biodiversity.",
    "about/river",
  ],
  [
    "Innovation",
    "Use field data, irrigation planning and modern agronomy to guide decisions.",
    "agriculture/drip",
  ],
  [
    "Community development",
    "Build shared opportunities and agricultural skills in Mkuranga.",
    "team/learning",
  ],
] as const;
export default function Approach() {
  return (
    <ReadingStory
      id="approach"
      index="03 / Our approach"

      title={
        <>
          What <em>guides us</em> each season.
        </>
      }
      intro="These are the commitments we aim to bring to our fields, our herds and the communities around us."
      photo="home/meadow"
      articles={principles.map(([title, summary, image], i) => ({
        title,
        summary,
        image,
        detail: [
          "agriculture/crops",
          "home/meadow",
          "about/coast",
          "agriculture/tractor",
          "team/field",
        ][i],
      }))}
    />
  );
}
