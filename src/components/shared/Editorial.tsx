import Image from "next/image";
export function Photo({
  name,
  alt = "",
  priority = false,
  compact = false,
}: {
  name: string;
  alt?: string;
  priority?: boolean;
  compact?: boolean;
}) {
  return (
    <Image
      src={"/images/" + name + ".webp"}
      alt={alt}
      fill
      unoptimized={!compact}
      sizes={compact ? "(max-width:760px) 30vw, 240px" : undefined}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      draggable={false}
    />
  );
}
export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M4 16 16 4M4 4h12v12" />
    </svg>
  );
}
export function Accordion({ items }: { items: string[][] }) {
  return (
    <div className="accordion">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
