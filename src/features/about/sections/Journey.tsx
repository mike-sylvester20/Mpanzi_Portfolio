import AutoRail from "@/components/animations/AutoRail";
// Planning stages only, not historical claims.
const stages = [
  [
    "Land assessment",
    "Study soil, rainfall and water availability before choosing what to grow.",
  ],
  [
    "Cultivation",
    "Plan planting, irrigation and harvest around the coastal seasons.",
  ],
  [
    "Livestock care",
    "Coordinate pasture rotation and cattle care with crop production.",
  ],
  [
    "Long-term growth",
    "Develop skills, infrastructure and partnerships throughout the region.",
  ],
];
export default function Journey() {
  return (
    <section className="pad dark journey">
      <div className="wrap">
        <small>05 / Our journey</small>
        <h2>
          Milestones <em>in motion</em>.
        </h2>
        <p>
          Our aims for developing the farm, from the first soil assessment to
          long-term partnerships.
        </p>
      </div>
      <AutoRail label="Farm development goals" speed={24}>
        {stages.map(([title, body], i) => (
          <article key={title}>
            <b>0{i + 1}</b>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </AutoRail>
    </section>
  );
}
