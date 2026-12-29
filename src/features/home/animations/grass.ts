import { pasture } from "./pasture";
// The horizon is a still backdrop. Each band of blades has fixed roots,
// a shared travelling gust and independent, smaller tip movements.
export function plant(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const w = (canvas.width = Math.min(
    1000,
    Math.round(innerWidth * Math.min(devicePixelRatio, 1.25)),
  ));
  const h = (canvas.height = Math.round(
    ((w * innerHeight) / innerWidth) * 0.7,
  ));
  const grassLine = (innerWidth <= 760 ? 0.542 : 0.464) * h;
  const colors = [
    "#344b0e",
    "#68881a",
    "#91aa28",
    "#c1c945",
    "#dada61",
    "#eaec96",
    "#172e0c",
  ];
  const bands = Array.from({ length: 14 }, (_, row) => {
    const d = (row + 1) / 14;
    return Array.from(
      { length: Math.floor(w * (row < 7 ? 0 : 0.115 + d * 0.026)) },
      () => {
        const x = Math.random() * 1.12 - 0.06;
        const y = (row + Math.random()) / 13;
        const len =
          (0.025 + d * 0.075 + d * d * 0.235) *
          h *
          (0.35 + Math.random() * 0.8);
        return {
          x: x * w,
          y: y * h,
          len,
          tilt: Math.random() - 0.58,
          phase: Math.random() * 6.28,
          width: (0.8 + Math.random() * 2.35) * (0.55 + 2.1 * d * d),
          color: colors[Math.floor(Math.random() * 7)],
          depth: d,
        };
      },
    );
  });
  return (t: number) => {
    ctx.clearRect(0, 0, w, h);
    for (const [index, band] of bands.entries()) {
      if (index === 11) pasture(ctx, t, w, h);
      for (const b of band) {
        if (b.y <= grassLine) continue;
        const { x, y, len, tilt, phase, width, color, depth } = b;
        const wave = Math.sin(
          (x / w) * 10 +
            (y / h) * 7 -
            t * 2.25 +
            Math.sin((y / h) * 13 + t * 0.82),
        );
        const gust =
          wave * 0.29 + Math.sin(t * 1.6 - (x / w) * 5 + depth * 14) * 0.16;
        const bend =
          len * (tilt + 0.17 + gust + Math.sin(phase + t * 3.6) * 0.085);
        const top = Math.max(grassLine, y - len + Math.abs(bend) * 0.23);
        if (top >= y) continue;
        ctx.globalAlpha = (0.19 + 0.25 * depth) * (0.82 + 0.18 * wave);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(
          x + bend * 0.17 - width,
          top + len * 0.23,
          x + bend,
          top,
        );
        ctx.quadraticCurveTo(
          x + bend * 0.17 + width,
          top + len * 0.23,
          x + width,
          y,
        );
        ctx.fill();
      }
    }
  };
}
