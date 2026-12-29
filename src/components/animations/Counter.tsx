export default function Counter({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const format = (number: number) => String(number).padStart(2, "0");
  return (
    <span className="position">
      <span className="sr-only">
        {current} of {total}
      </span>
      <span className="number-window" aria-hidden="true">
        <span
          className="number-reel"
          style={{
            transform: "translateY(" + (-(current - 1) * 100) / total + "%)",
          }}
        >
          {Array.from({ length: total }, (_, i) => (
            <span key={i}>{format(i + 1)}</span>
          ))}
        </span>
      </span>
      <span aria-hidden="true"> / {format(total)}</span>
    </span>
  );
}

export function SectionNumber({ value }: { value: number }) {
  return (
    <span className="number-window">
      <span className="sr-only">{String(value).padStart(2, "0")}</span>
      <span
        aria-hidden="true"
        className="number-reel"
        data-count={value}
        style={{
          transform: "translateY(" + (-100 * value) / (value + 1) + "%)",
        }}
      >
        {Array.from({ length: value + 1 }, (_, i) => (
          <span key={i}>{String(i).padStart(2, "0")}</span>
        ))}
      </span>
    </span>
  );
}
