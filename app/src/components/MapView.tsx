import { useEffect, useRef } from "react";
import { Map as MlMap, Marker, LngLatBounds, setWorkerUrl, type GeoJSONSource } from "maplibre-gl";

setWorkerUrl(`${import.meta.env.BASE_URL}maplibre-worker.js`);
import type { Lang, Poi } from "../lib/types";
import { CATEGORY_COLORS } from "../lib/game";

const STYLE_LIGHT = "https://tiles.openfreemap.org/styles/positron";
const STYLE_DARK = "https://tiles.openfreemap.org/styles/dark";
const CENTER: [number, number] = [27.2265, 38.4575];

export interface UserLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

interface Props {
  pois: Poi[];
  discoveries: Record<string, { firstAt: number; count: number }>;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  theme: "light" | "dark";
  mode: "demo" | "real";
  onLocation: (loc: UserLocation | null, error?: string) => void;
  lang: Lang;
}

function circle(lng: number, lat: number, meters: number): GeoJSON.Feature<GeoJSON.Polygon> {
  const points: [number, number][] = [];
  const dLat = meters / 111320;
  const dLng = meters / (111320 * Math.cos((lat * Math.PI) / 180));
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    points.push([lng + dLng * Math.cos(a), lat + dLat * Math.sin(a)]);
  }
  return { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [points] } };
}

function convexHull(points: [number, number][]): [number, number][] {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: [number, number], a: [number, number], b: [number, number]) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: [number, number][] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: [number, number][] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

export function MapView({ pois, discoveries, selectedId, onSelect, theme, mode, onLocation, lang }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const userRef = useRef<Marker | null>(null);
  const centeredRef = useRef(false);

  useEffect(() => {
    if (!boxRef.current || mapRef.current) return;
    const map = new MlMap({
      container: boxRef.current,
      style: theme === "dark" ? STYLE_DARK : STYLE_LIGHT,
      center: CENTER,
      zoom: 15.1,
      minZoom: 12.5,
      maxZoom: 19,
      attributionControl: { compact: true },
    });
    mapRef.current = map;
    (window as unknown as { __egeMap?: MlMap }).__egeMap = map;
    map.on("error", (e) => console.error("MAPERROR", e.error?.message ?? String(e)));
    map.on("click", () => onSelect(null));
    map.on("load", () => {
      map.resize();
      const hull = convexHull(pois.map((p) => [p.lng, p.lat] as [number, number]));
      if (!map.getSource("campus")) map.addSource("campus", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "Polygon", coordinates: [[...hull, hull[0]]] },
        },
      });
      if (!map.getLayer("campus-fill"))
        map.addLayer({
          id: "campus-fill",
          type: "fill",
          source: "campus",
          paint: { "fill-color": "#80CDEC", "fill-opacity": 0.07 },
        });
      if (!map.getLayer("campus-line"))
        map.addLayer({
          id: "campus-line",
          type: "line",
          source: "campus",
          paint: { "line-color": "#0D71D1", "line-width": 1.5, "line-opacity": 0.45, "line-dasharray": [2, 2] },
        });
      map.addSource("selection", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      map.addLayer({
        id: "selection-fill",
        type: "fill",
        source: "selection",
        paint: { "fill-color": "#51D6F7", "fill-opacity": 0.18 },
      });
      map.addLayer({
        id: "selection-line",
        type: "line",
        source: "selection",
        paint: { "line-color": "#0D71D1", "line-width": 2, "line-dasharray": [2, 2] },
      });
    });
    const bounds = new LngLatBounds();
    pois.forEach((p) => bounds.extend([p.lng, p.lat]));
    if (pois.length) map.fitBounds(bounds, { padding: 54, maxZoom: 16, duration: 0 });
    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setStyle(theme === "dark" ? STYLE_DARK : STYLE_LIGHT);
    map.once("styledata", () => {
      const hull = convexHull(pois.map((p) => [p.lng, p.lat] as [number, number]));
      if (!map.getSource("campus")) {
        map.addSource("campus", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: { type: "Polygon", coordinates: [[...hull, hull[0]]] },
          },
        });
        map.addLayer({
          id: "campus-fill",
          type: "fill",
          source: "campus",
          paint: { "fill-color": "#80CDEC", "fill-opacity": 0.07 },
        });
        map.addLayer({
          id: "campus-line",
          type: "line",
          source: "campus",
          paint: { "line-color": "#0D71D1", "line-width": 1.5, "line-opacity": 0.45, "line-dasharray": [2, 2] },
        });
      }
      if (!map.getSource("selection")) {
        map.addSource("selection", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      }
      if (!map.getLayer("selection-fill")) {
        map.addLayer({
          id: "selection-fill",
          type: "fill",
          source: "selection",
          paint: { "fill-color": "#51D6F7", "fill-opacity": 0.18 },
        });
        map.addLayer({
          id: "selection-line",
          type: "line",
          source: "selection",
          paint: { "line-color": "#0D71D1", "line-width": 2, "line-dasharray": [2, 2] },
        });
      }
    });
  }, [theme]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
    pois.forEach((poi) => {
      const el = document.createElement("button");
      el.className = "ege-marker";
      el.style.setProperty("--pin", CATEGORY_COLORS[poi.category]);
      if (discoveries[poi.id]) el.classList.add("is-discovered");
      if (selectedId === poi.id) el.classList.add("is-selected");
      el.setAttribute("aria-label", poi.name[lang]);
      el.title = poi.name[lang];
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        onSelect(poi.id);
      });
      const marker = new Marker({ element: el, anchor: "center" })
        .setLngLat([poi.lng, poi.lat])
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [pois, discoveries, selectedId, lang, onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const poi = pois.find((p) => p.id === selectedId);
    const run = () => {
      const src = map.getSource("selection") as GeoJSONSource | undefined;
      if (!src) return;
      if (!poi) {
        void src.setData({ type: "FeatureCollection", features: [] });
        return;
      }
      void src.setData({ type: "FeatureCollection", features: [circle(poi.lng, poi.lat, poi.radius)] });
      map.easeTo({ center: [poi.lng, poi.lat], duration: 450, zoom: Math.max(map.getZoom(), 16) });
    };
    if (map.isStyleLoaded() && map.getSource("selection")) run();
    else map.once("styledata", run);
  }, [selectedId, pois, theme]);

  useEffect(() => {
    if (mode !== "real") {
      userRef.current?.remove();
      userRef.current = null;
      onLocation(null);
      return;
    }
    if (!navigator.geolocation) {
      onLocation(null, "unsupported");
      return;
    }
    const watch = navigator.geolocation.watchPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy };
        onLocation(loc);
        const map = mapRef.current;
        if (!map) return;
        if (!userRef.current) {
          const el = document.createElement("div");
          el.className = "user-dot";
          userRef.current = new Marker({ element: el, anchor: "center" }).setLngLat([loc.lng, loc.lat]).addTo(map);
        } else {
          userRef.current.setLngLat([loc.lng, loc.lat]);
        }
        if (!centeredRef.current) {
          centeredRef.current = true;
          map.easeTo({ center: [loc.lng, loc.lat], zoom: 16, duration: 700 });
        }
      },
      (err) => onLocation(null, err.message),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 12000 }
    );
    return () => navigator.geolocation.clearWatch(watch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  return <div className="map-canvas" ref={boxRef} />;
}
