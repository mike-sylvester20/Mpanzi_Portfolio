import ReadingStory from "@/components/shared/ReadingStory";
import { areas } from "../content";
export default function Activities({ full = false }: { full?: boolean }) {
  return (
    <ReadingStory
      id={full ? "chapters" : "activities"}
      index={full ? "01 / The work" : "02 / Our activities"}
      title={
        full ? (
          <>
            Three parts of <em>one farm</em>.
          </>
        ) : (
          <>
            Cultivating across <em>disciplines</em>.
          </>
        )
      }
      intro="Explore how crop production, cattle care and field operations fit together."
      photo="about/coast"
      articles={areas}
    />
  );
}
