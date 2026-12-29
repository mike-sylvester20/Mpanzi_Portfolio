// Articulated silhouettes in ground-relative coordinates.
type Pen = CanvasRenderingContext2D;
const { sin, cos } = Math;
function oval(
  c: Pen,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  angle = 0,
) {
  c.beginPath();
  c.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}
function line(c: Pen, color: string, width: number, ...points: number[]) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.stroke();
}
function cow(c: Pen, t: number, coat: string) {
  const weight = 2.3 * sin(t * 0.83);
  const graze = 0.5 + 0.5 * sin(t * 1.14 + 0.6 * cos(t * 0.68));
  oval(c, -9, 0, 31, 3, "#16200ca1");
  // Hooves stay planted except during the swing phase.
  for (const side of [-1, 1])
    for (const hip of [-15, 14]) {
      const end = hip + side * 3;
      const phase = t * 0.83 + side * 1.57 + (hip > 0 ? 0 : Math.PI);
      const lift = Math.max(0, cos(phase) - 0.55) * 8;
      line(
        c,
        side === 1 ? "#362619" : "#201c11",
        2.5,
        hip + weight,
        -19,
        end + (hip > 0 ? -1 : 2) + lift * 0.6,
        -9,
        end + sin(phase) * lift,
        -lift,
      );
      line(c, coat, 5, hip + weight, -21, end, -14);
    }
  c.translate(weight, 0);
  line(c, "#322512", 1.5, -18, -25, -22, -18, -23 - 5 * sin(t * 2.3), -9);
  oval(c, -23 - 5 * sin(t * 2.3), -8, 1.6, 3, "#251b10");
  oval(c, 0, -22, 21, 10, coat);
  oval(c, -13, -22, 9, 11, coat);
  oval(c, 13, -23, 8, 11, coat);
  oval(c, -4, -18, 12, 6, "#301b113d");
  oval(c, 15, -30, 5, 4, "#714524");
  line(
    c,
    "#f3c171a6",
    1.4,
    -16,
    -32,
    -11,
    -32,
    1,
    -31,
    10,
    -31,
    14,
    -34,
    17,
    -33,
  );
  c.translate(15, -25);
  c.rotate(0.16 + graze * 0.82);
  line(c, coat, 10, 0, 0, 11, 0, 18, 3);
  line(c, "#dda660", 1, 1, -5, 12, -5, 18, -2);
  c.translate(18, 3);
  c.rotate(0.82 - graze * 0.4);
  oval(c, 2, 0, 8, 4.6, coat);
  oval(c, 9, 0, 3.6, 3.2, "#241912");
  oval(c, -2, 5, 2, 4, "#44291b", 0.5);
  line(c, "#edcf94", 1.4, -3, -3, -7, -7, -6, -10);
  oval(c, 2, -2, 0.9, 0.9, "#160e08");
}
function worker(c: Pen, t: number, shirt: string) {
  const lean = 0.32 + 1.01 * (0.5 + 0.5 * sin(t * 1.24)),
    knee = 2 + sin(t * 1.24);
  const x = sin(lean) * 15,
    y = -17 + 2 * knee - cos(lean) * 15;
  oval(c, -6, 0, 18, 2, "#17200fab");
  for (const s of [-1, 1])
    line(c, "#292a21", 4, 0, -18 + knee, 3 * knee + s * 3, -10, s * 6, 0);
  line(c, shirt, 8, 0, -17 + knee, x, y);
  line(c, "#241c13", 3, x, y, x + 7, -12, x + 10 + sin(2 * t) * 4, -5);
  line(c, "#54301c", 1.5, x + 1, y + 1, x + 20 + sin(2 * t) * 6, -1);
  line(
    c,
    "#392517",
    3,
    x - 2,
    y + 1,
    x + 1,
    y + 9,
    x + 6 + sin(t * 2) * 3,
    y + 13,
  );
  line(c, shirt, 4.5, x - 2, y, x, y + 5);
  oval(c, x + 2, y - 5, 3.5, 4.7, "#382414", lean * 0.45);
  oval(c, x + 1, y - 9, 4.8, 3.4, "#b5874d", lean * 0.45);
  oval(c, x + 1, y - 8, 8, 1.5, "#ffe4a2", lean * 0.45);
}
export function pasture(c: Pen, t: number, w: number, h: number) {
  const mobile = innerWidth <= 760;
  const s = Math.min(w / (mobile ? 430 : 1080), h / 440);
  const base = mobile ? 0.57 : 0.49;
  function place(
    x: number,
    y: number,
    size: number,
    face: number,
    draw: () => void,
  ) {
    c.save();
    c.globalAlpha = 1;
    c.translate(x * w, (base + y) * h);
    c.scale(face * size * s, size * s);
    draw();
    c.restore();
  }
  place(mobile ? 0.75 : 0.84, -0.028, 0.87, 1, () =>
    worker(c, t + 2, "#ad5e30"),
  );
  place(mobile ? 0.32 : 0.23, -0.015, 0.78, -1, () =>
    cow(c, t + 2.7, "#a46938"),
  );
  place(mobile ? 0.16 : 0.14, 0.018, 1.02, 1, () => cow(c, t, "#53321e"));
  place(mobile ? 0.62 : 0.76, 0.016, 1.04, 1, () => worker(c, t, "#648ab2"));
}
