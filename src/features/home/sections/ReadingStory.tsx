import type { ReactNode } from "react";
import Counter from "@/components/animations/Counter";
import { Photo } from "@/components/shared/Editorial";
type Props = {
  id: string;
  index: string;
  title: ReactNode;
  intro: string;
  photo: string;
  count: string;
  articles: readonly (readonly [string, string, string])[];
};
export default function ReadingStory({
  id,
  index,
  title,
  intro,
  photo,
  count,
  articles,
}: Props) {
  return (
    <section
      id={id}
      className={"reading pad " + (id === "activities" ? "dark" : "paper")}
    >
      <div className="wrap">
        <div className="summary-side">
          <div className="eyebrow">
            <small>{index}</small>
            <Counter total={articles.length} label={count} />
          </div>
          <div className="overview">
            <h2>{title}</h2>
            <p>{intro}</p>
            <div className="photo">
              <Photo name={photo} />
            </div>
          </div>
        </div>
        <div className="stories">
          {articles.map(([heading, description, img], i) => (
            <article
              key={heading}
              id={id === "activities" ? "area-" + i : undefined}
            >
              <div className="photo">
                <Photo name={img} />
              </div>
              <b>0{i + 1}</b>
              <h3>{heading}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
