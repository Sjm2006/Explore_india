import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AlertTriangle } from 'lucide-react';

const pin = (active) => L.divIcon({ className: 'map-pin-wrap', html: `<span class="map-pin${active ? ' is-active' : ''}"></span>`, iconSize: [28, 28], iconAnchor: [14, 14] });

export default function IndiaMap({ destinations, selectedSlug, onSelect, interactive = true, className = '' }) {
  const elRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef(new Map());
  const onSelectRef = useRef(onSelect);
  const errors = useRef(0);
  const [tileFailed, setTileFailed] = useState(false);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const map = L.map(elRef.current, {
      center: [22.5, 80], zoom: 5, minZoom: 4, maxZoom: 12,
      scrollWheelZoom: interactive, zoomControl: interactive, dragging: interactive, doubleClickZoom: interactive,
      touchZoom: interactive, boxZoom: interactive, keyboard: interactive,
    });
    const layer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
    layer.on('tileerror', () => { errors.current += 1; if (errors.current >= 4) setTileFailed(true); });
    layer.on('tileload', () => { if (errors.current) { errors.current = 0; setTileFailed(false); } });
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; markersRef.current.clear(); };
  }, [interactive]);

  // markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();
    destinations.forEach((d) => {
      const m = L.marker([d.coordinates.lat, d.coordinates.lng], { icon: pin(false), title: `${d.name}, ${d.state}`, alt: d.name, keyboard: interactive, riseOnHover: true })
        .addTo(map).bindTooltip(d.name, { direction: 'top', offset: [0, -12] });
      m.on('click', () => onSelectRef.current?.(d.slug));
      markersRef.current.set(d.slug, m);
    });
    if (destinations.length) {
      map.fitBounds(L.latLngBounds(destinations.map((d) => [d.coordinates.lat, d.coordinates.lng])), { padding: [48, 48], maxZoom: 6, animate: false });
    }
  }, [destinations, interactive]);

  // selection
  useEffect(() => {
    const map = mapRef.current;
    markersRef.current.forEach((m, slug) => m.setIcon(pin(slug === selectedSlug)));
    const d = destinations.find((x) => x.slug === selectedSlug);
    if (map && d && interactive) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      map.flyTo([d.coordinates.lat, d.coordinates.lng], Math.max(map.getZoom(), 6), { animate: !reduce, duration: 0.8 });
    }
  }, [selectedSlug, destinations, interactive]);

  return (
    <div className={`relative ${className}`}>
      <div ref={elRef} className="map-dark absolute inset-0 z-0" role="region" aria-label="Interactive map of India showing destination markers" />
      {tileFailed && (
        <div role="alert" className="absolute inset-x-4 top-4 z-[500] flex items-center gap-2 rounded-xl bg-red-950/90 px-4 py-3 text-sm text-red-100">
          <AlertTriangle size={16} aria-hidden="true" /> Map tiles could not load. Check your connection; markers still work.
        </div>
      )}
    </div>
  );
}
