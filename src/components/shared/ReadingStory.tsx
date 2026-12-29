"use client";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Photo, Arrow } from "./Editorial";
import Counter from "@/components/animations/Counter";
type Article = {
  id?: string;
  title: string;
  image: string;
  detail: string;
  summary: string;
  body?: string;
  themes?: readonly string[];
};
type Props = {
  id: string;
  index: string;
  title: ReactNode;
  intro: string;
  photo: string;
  articles: readonly Article[];
};
export default function ReadingStory({
  id,
  index,
  title,
  intro,
  photo,
  articles,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const timeline = (index: number) => "--step-" + index;
  const full = id === "chapters",
    preview = id === "activities";
  useEffect(() => {
    const root = ref.current!;
    const blocks = Array.from(root.querySelectorAll("article"));
    const images = Array.from(
      root.querySelectorAll<HTMLImageElement>(".visual img"),
    );
    let observer: IntersectionObserver,
      requested = -1,
      alive = true;
    function update() {
      if (!alive) return;
      const middle = Math.round(innerHeight * 0.52);
      const next = blocks.reduce(
        (i, block, n) => (block.getBoundingClientRect().top <= middle ? n : i),
        0,
      );
      const top = blocks[next].getBoundingClientRect().top;
      const desktop = images[next].offsetWidth > 0;
      if (top < innerHeight) blocks[next].classList.add("seen");
      if (requested === next) return;
      requested = next;
      if (!desktop) {
        setActive(next);
        return;
      }
      const show = () => {
        if (alive && next === requested) setActive(next);
      };
      for (const image of images.slice(Math.max(0, next - 1), next + 2)) {
        image.loading = "eager";
        if (image === images[next]) {
          if (image.complete) show();
          else image.decode().then(show, show);
        } else image.decode().catch(() => {});
      }
    }
    function observe() {
      observer?.disconnect();
      // Keep the activation band inside even a temporarily collapsed viewport.
      const height = Math.max(1, innerHeight);
      const top = Math.min(Math.round(height * 0.52), height - 1);
      const bottom = Math.max(0, height - top - 2);
      observer = new IntersectionObserver(update, {
        rootMargin: `${-top}px 0px ${-bottom}px 0px`,
      });
      blocks.forEach((block) => observer.observe(block));
      requested = -1;
      update();
    }
    observe();
    window.addEventListener("resize", observe);
    window.addEventListener("pageshow", update);
    return () => {
      alive = false;
      observer.disconnect();
      window.removeEventListener("resize", observe);
      window.removeEventListener("pageshow", update);
    };
  }, []);
  return (
    <section
      ref={ref}
      id={id}
      className={"reading pad " + (id === "approach" ? "paper" : "dark")}
    >
      <div
        className="wrap"
        style={
          {
            "--steps": articles.map((_, i) => timeline(i)).join(","),
          } as CSSProperties
        }
      >
        <div className="summary-side">
          <div className="eyebrow">
            <small>{index}</small>
            <Counter current={active + 1} total={articles.length} />
          </div>
          <h2>{title}</h2>
          <p>{intro}</p>
          {preview && (
            <Link className="text-link" href="/activities">
              Explore our activities <Arrow />
            </Link>
          )}
          <div className="stage photo" aria-hidden="true">
            <Photo name={photo} />
            {articles.map((a, i) => (
              <div
                className="visual"
                style={{ "--step": timeline(i) } as CSSProperties}
                data-current={active === i}
                key={a.title}
              >
                <Photo name={a.image} />
              </div>
            ))}
          </div>
        </div>
        <div className="stories">
          {articles.map((a, i) => {
            const last = a.title.lastIndexOf(" ") + 1;
            return (
              <article
                key={a.title}
                style={{ "--step": timeline(i) } as CSSProperties}
                id={full ? a.id : preview ? "area-" + i : undefined}
              >
                <div className="step">
                  <div className="photo detail">
                    <Photo name={a.detail} />
                  </div>
                  <div className="photo paired">
                    <Photo name={a.image} />
                  </div>
                  <b>0{i + 1}</b>
                  <h3>
                    {full ? (
                      <>
                        {a.title.slice(0, last)}
                        <em>{a.title.slice(last)}</em>
                      </>
                    ) : (
                      a.title
                    )}
                  </h3>
                  <p>{full ? a.body : a.summary}</p>
                  {full && (
                    <ul>
                      {a.themes?.map((theme) => (
                        <li key={theme}>{theme}</li>
                      ))}
                    </ul>
                  )}
                  {preview && (
                    <Link className="text-link" href={"/activities#" + a.id}>
                      Explore {a.title.toLowerCase()} <Arrow />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
