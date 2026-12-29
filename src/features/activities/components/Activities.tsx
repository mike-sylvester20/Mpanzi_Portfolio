import ReadingStory from "@/features/home/sections/ReadingStory";
const areas = [
  [
    "Crop Production",
    "Seasonal cultivation starts with healthy soil, careful irrigation and a plan for harvest.",
    "agriculture/crops",
  ],
  [
    "Livestock Farming",
    "Cattle need space to graze, clean water and close attention to the health of each animal.",
    "livestock/cattle",
  ],
  [
    "Agricultural Operations",
    "Planning water use, maintaining equipment and coordinating field work keep each growing cycle on track.",
    "agriculture/tractor",
  ],
] as const;
export default function Activities() {
  return (
    <ReadingStory
      id="activities"
      index="02 / Our activities"
      count="activity areas"
      title={
        <>
          Cultivating across <em>disciplines</em>.
        </>
      }
      intro="Explore how crop production, cattle care and field operations fit together."
      photo="about/coast"
      articles={areas}
    />
  );
}
