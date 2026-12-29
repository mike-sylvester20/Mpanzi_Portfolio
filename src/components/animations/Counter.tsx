export default function Counter({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <span className="position">
      <span key={current}>{String(current).padStart(2, "0")}</span> /{" "}
      {String(total).padStart(2, "0")}
    </span>
  );
}
