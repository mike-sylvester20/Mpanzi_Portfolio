import { geoOrthographic, geoGraticule10, geoPath, geoDistance } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { allowMotion } from "@/hooks/use-motion";
import { locationData } from "@/config/site";
export type GlobeController = ReturnType<typeof mount>;
type Camera = { lon: number; lat: number; zoom: number };
const east: Readonly<Camera> = { lon: 30, lat: 5, zoom: 1 };
const limit = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
export function mount(
  svg: SVGSVGElement,
  world: FeatureCollection,
  detail: (value: boolean) => void,
) {
  const country = world.features.find((f) => f.id === locationData.countryId)!;
  const grid = geoGraticule10(),
    projection = geoOrthographic()
      .translate([300, 300])
      .clipExtent([
        [0, 0],
        [600, 600],
      ]);
  const path = geoPath(projection);
  const [land, lines, tanzania, leader, label] = svg.children;
  let camera: Camera = { lon: -23, lat: 5, zoom: 0.76 },
    frame = 0,
    local = false;
  let finish = () => {};
  function draw() {
    const { lon, lat, zoom } = camera;
    projection.rotate([-lon, -lat]).scale(274 * zoom);
    land.setAttribute("d", world.features.map((f) => path(f)).join(""));
    lines.setAttribute("d", path(grid)!);
    tanzania.setAttribute("d", path(country) ?? "");
    const [x, y] = projection([35, -6])!;
    const dir = x > 430 ? -1 : 1;
    leader.setAttribute(
      "d",
      "M" + x + " " + y + "l" + 45 * dir + " 42h" + 60 * dir,
    );
    label.setAttribute("x", String(x + dir * 42));
    label.setAttribute("y", String(y + 68));
    label.setAttribute("text-anchor", dir === 1 ? "start" : "end");
    svg.classList.toggle(
      "settled",
      geoDistance([lon, lat], [35, -6]) < 1.5 && y < 510 && zoom < 3,
    );
    svg.parentElement!.style.setProperty("--size", 91.333 * zoom + "%");
  }
  function stop() {
    cancelAnimationFrame(frame);
    finish = () => {};
  }
  function glide(target: Camera, ms: number, show = false) {
    stop();
    if (local) {
      local = false;
      detail(false);
    }
    const start = performance.now(),
      from = camera;
    const delta = ((((target.lon - from.lon) % 360) + 540) % 360) - 180;
    finish = () => {
      stop();
      camera = { ...target };
      draw();
      local = show;
      detail(show);
    };
    function step(now: number) {
      const u = limit((now - start) / ms, 0, 1);
      if (u >= 1 || !allowMotion()) {
        finish();
        return;
      }
      const t = 1 - (1 - u) ** 3;
      camera = {
        lon: from.lon + delta * t,
        lat: from.lat + (target.lat - from.lat) * t,
        zoom: from.zoom + (target.zoom - from.zoom) * t,
      };
      draw();
      frame = requestAnimationFrame(step);
    }
    step(start);
  }
  function key(k: string) {
    if (k === "Escape" || (local && k === "-")) glide(east, 560);
    else if (k === "Enter") glide({ lon: 35, lat: -6, zoom: 4 }, 850, true);
    else if (
      !local &&
      [
        "+",
        "=",
        "-",
        "ArrowUp",
        "ArrowDown",
        "ArrowRight",
        "ArrowLeft",
      ].includes(k)
    ) {
      const { lon, lat, zoom } = camera;
      const dx = k === "ArrowLeft" ? -12 : k === "ArrowRight" ? 12 : 0;
      const dy = k === "ArrowDown" ? -10 : k === "ArrowUp" ? 10 : 0;
      glide(
        {
          lon: lon + dx / zoom,
          lat: limit(lat + dy / zoom, -85, 85),
          zoom: limit(
            zoom * (k === "-" ? 0.72 : k === "+" || k === "=" ? 1.4 : 1),
            0.75,
            5,
          ),
        },
        180,
      );
    } else return false;
    return true;
  }
  const points = new Map<number, PointerEvent>();
  let moved = false,
    startX = 0,
    startY = 0,
    selected = false;
  function down(e: PointerEvent) {
    stop();
    if (!points.size) {
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      selected = e.target === tanzania || e.target === label;
    } else moved = true;
    points.set(e.pointerId, e);
    svg.setPointerCapture(e.pointerId);
  }
  function distance() {
    const [a, b] = Array.from(points.values());
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  function move(e: PointerEvent) {
    const before = points.get(e.pointerId);
    if (!before) return;
    if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) < 5)
      return;
    moved = true;
    const span = points.size === 2 ? distance() : 0;
    points.set(e.pointerId, e);
    if (span > 0)
      camera.zoom = limit((camera.zoom * distance()) / span, 0.75, 5);
    else {
      const scale = 145 / svg.getBoundingClientRect().width / camera.zoom;
      camera.lon -= (e.clientX - before.clientX) * scale;
      camera.lat = limit(
        camera.lat + (e.clientY - before.clientY) * scale,
        -85,
        85,
      );
    }
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }
  function end(e: PointerEvent) {
    if (!points.delete(e.pointerId)) return;
    if (!moved && selected && e.type === "pointerup") key("Enter");
  }
  glide(east, 2000);
  svg.classList.add("loaded");
  svg.addEventListener("pointerdown", down);
  svg.addEventListener("pointermove", move);
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  return {
    key,
    finish: () => finish(),
    dispose() {
      stop();
      svg.removeEventListener("pointerdown", down);
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerup", end);
      svg.removeEventListener("pointercancel", end);
    },
  };
}
