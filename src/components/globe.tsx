import { useEffect, useMemo, useRef, useState } from "react";
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { Car, Plane, Ship, TrainFront } from "lucide-react";
import { destinations, tx, type Destination } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { SectionIcon } from "@/components/ui";

const ORIGIN: [number, number] = [-117.04, 32.51];
const LAND_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json";

type Mode = "plane" | "boat" | "train" | "car";

const modeMeta: Record<Mode, { icon: typeof Plane; ms: number; key: "modePlane" | "modeBoat" | "modeTrain" | "modeCar" }> = {
  plane: { icon: Plane, ms: 2200, key: "modePlane" },
  boat: { icon: Ship, ms: 4200, key: "modeBoat" },
  train: { icon: TrainFront, ms: 3200, key: "modeTrain" },
  car: { icon: Car, ms: 3000, key: "modeCar" },
};

export function Globe({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { t, lang } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("plane");
  const [routeOn, setRouteOn] = useState(false);
  const selected = destinations.find((d) => d.id === selectedId) ?? null;
  const api = useRef({
    selected: null as Destination | null,
    mode: "plane" as Mode,
    routeOn: false,
    spin: true,
    reduced: false,
    routeStamp: 0,
  });
  api.current.selected = selected;
  api.current.mode = mode;
  api.current.routeOn = routeOn;

  const km = useMemo(() => {
    if (!selected || !routeOn) return null;
    const theta = geoDistance(ORIGIN, [selected.lon, selected.lat]);
    return Math.round(theta * 6371);
  }, [selected, routeOn]);

  useEffect(() => {
    setRouteOn(false);
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    api.current.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const proj = geoOrthographic().clipAngle(90).precision(0.5);
    const path = geoPath(proj, ctx);
    const grat = geoGraticule10();
    const sphere = { type: "Sphere" };
    let land: unknown = null;
    let alive = true;
    let rot: [number, number] = [-100, -20];
    let target: [number, number] | null = null;
    let scale = 180;
    let targetScale = 180;
    let base = 180;
    let width = 0;
    let height = 0;
    const hits: { id: string; x: number; y: number }[] = [];
    let drag: { x: number; y: number; rot: [number, number]; moved: boolean } | null = null;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      base = Math.min(width, height) * 0.42;
      if (!target) scale = targetScale = base;
    };
    resize();

    fetch(LAND_URL)
      .then((r) => r.json())
      .then((topo: { objects: { land: unknown } }) => {
        if (alive) land = feature(topo, topo.objects.land);
      })
      .catch(() => {
        land = null;
      });

    const project = (coord: [number, number]) => {
      const visible = geoDistance(coord, [-rot[0], -rot[1]]) <= Math.PI / 2;
      if (!visible) return null;
      const point = proj(coord) as [number, number] | null;
      return point;
    };

    const frame = (ts: number) => {
      if (!alive) return;
      const place = api.current.selected;
      if (place && !api.current.spin) target = [-place.lon, -place.lat];
      if (target && !drag) {
        rot = [rot[0] + (((target[0] - rot[0] + 540) % 360) - 180) * 0.06, rot[1] + (target[1] - rot[1]) * 0.06];
      } else if (api.current.spin && !drag && !api.current.reduced) {
        rot = [rot[0] + 0.15, rot[1]];
      }
      const want =
        api.current.routeOn && place
          ? Math.max(base, Math.min(base * 2.6, base * 1.8))
          : place
            ? base * 1.7
            : base;
      targetScale = want;
      scale += (targetScale - scale) * 0.06;
      proj.rotate(rot).scale(scale).translate([width / 2, height / 2]);
      ctx.clearRect(0, 0, width, height);
      const glow = ctx.createRadialGradient(width / 2 - scale * 0.35, height / 2 - scale * 0.35, scale * 0.1, width / 2, height / 2, scale);
      glow.addColorStop(0, "#8fbcf0");
      glow.addColorStop(1, "#3f6fb0");
      ctx.save();
      ctx.shadowColor = "#8fbcf088";
      ctx.shadowBlur = 28;
      ctx.fillStyle = glow;
      ctx.beginPath();
      path(sphere);
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      path(grat);
      ctx.strokeStyle = "#ffffff22";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      if (land) {
        ctx.beginPath();
        path(land);
        ctx.fillStyle = "#eef5fb";
        ctx.fill();
        ctx.strokeStyle = "#c2dbee";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      hits.length = 0;
      for (const d of destinations) {
        const point = project([d.lon, d.lat]);
        if (!point) continue;
        hits.push({ id: d.id, x: point[0], y: point[1] });
        ctx.beginPath();
        ctx.arc(point[0], point[1], d.id === place?.id ? 6 : 3.4, 0, Math.PI * 2);
        ctx.fillStyle = d.id === place?.id ? "#ef6a5b" : "#f5b942";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      if (place && api.current.routeOn) {
        const interp = geoInterpolate(ORIGIN, [place.lon, place.lat]);
        const dur = modeMeta[api.current.mode].ms;
        const elapsed = ts - api.current.routeStamp;
        const p = api.current.reduced ? 1 : Math.min(1, elapsed / dur);
        const pts: [number, number][] = [];
        for (let i = 0; i <= 80 && i / 80 <= p; i++) pts.push(interp(i / 80));
        if (pts.length > 1) {
          ctx.beginPath();
          path({ type: "LineString", coordinates: pts });
          ctx.setLineDash([3, 8]);
          ctx.lineDashOffset = -ts / 40;
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "#fff";
          ctx.stroke();
          ctx.setLineDash([]);
        }
        const a = project(ORIGIN);
        if (a) {
          ctx.beginPath();
          ctx.arc(a[0], a[1], 5, 0, Math.PI * 2);
          ctx.fillStyle = "#f5b942";
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    };
    const raf = requestAnimationFrame(frame);
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    const pointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const down = (event: PointerEvent) => {
      const p = pointer(event);
      drag = { x: p.x, y: p.y, rot: [...rot], moved: false };
      canvas.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!drag) return;
      const p = pointer(event);
      const dx = p.x - drag.x;
      const dy = p.y - drag.y;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      rot = [drag.rot[0] + dx * 0.3, Math.max(-80, Math.min(80, drag.rot[1] - dy * 0.3))];
      target = null;
      api.current.spin = false;
    };
    const up = (event: PointerEvent) => {
      if (!drag) return;
      const p = pointer(event);
      if (!drag.moved) {
        let best: string | null = null;
        let dist = 18;
        for (const hit of hits) {
          const d = Math.hypot(hit.x - p.x, hit.y - p.y);
          if (d < dist) {
            dist = d;
            best = hit.id;
          }
        }
        if (best) onSelect(best);
      }
      drag = null;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [onSelect]);

  useEffect(() => {
    if (selectedId) api.current.spin = false;
  }, [selectedId]);

  useEffect(() => {
    if (routeOn) {
      api.current.spin = false;
      api.current.routeStamp = performance.now();
    }
  }, [routeOn, selectedId, mode]);

  const trace = () => {
    if (!selected) return;
    setRouteOn((v) => !v);
    api.current.spin = false;
  };

  return (
    <section id="planeta" className="section space">
      <div className="section-head">
        <h2><SectionIcon name="planeta" />{t("globeTitle")}</h2>
        <p>{t("globeLead")}</p>
      </div>
      <div className="globe-grid">
        <canvas ref={canvasRef} className="globe-canvas" role="img" aria-label={t("globeTitle")} />
        <div className="glass">
          <label className="field">
            {t("globePick")}
            <select
              value={selected?.id ?? ""}
              onChange={(e) => {
                if (e.target.value) onSelect(e.target.value);
              }}
            >
              <option value="">{t("globeEmpty")}</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {tx(lang, d.name)} · {tx(lang, d.country)}
                </option>
              ))}
            </select>
          </label>
          {selected ? (
            <div>
              <h3 className="font-display" style={{ marginBottom: "0.3rem" }}>
                {tx(lang, selected.name)}
              </h3>
              <p style={{ marginTop: 0 }}>{tx(lang, selected.summary)}</p>
              <p>
                {t("detailSeason")}: {tx(lang, selected.season)}
              </p>
            </div>
          ) : (
            <p>{t("globeHint")}</p>
          )}
          <p style={{ fontWeight: 700 }}>{t("globeFrom")}</p>
          <div className="modes">
            {(Object.keys(modeMeta) as Mode[]).map((id) => {
              const Icon = modeMeta[id].icon;
              return (
                <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>
                  <Icon size={16} aria-hidden="true" />
                  {t(modeMeta[id].key)}
                </button>
              );
            })}
          </div>
          <div className="actions" style={{ marginTop: "0.8rem" }}>
            <button type="button" className="btn" onClick={trace} disabled={!selected}>
              {routeOn ? t("globeClear") : t("globeTrace")}
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => {
                setRouteOn(false);
                api.current.spin = true;
              }}
            >
              {t("globeSpin")}
            </button>
          </div>
          {routeOn && km != null && selected ? (
            <p>
              <strong>
                {t(modeMeta[mode].key)} · Tijuana → {tx(lang, selected.name)} · {km.toLocaleString(lang === "es" ? "es-MX" : "en-US")} {t("globeKm")}
              </strong>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
