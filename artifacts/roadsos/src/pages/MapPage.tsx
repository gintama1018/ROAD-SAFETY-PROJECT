import { useState, useEffect, useRef } from "react";
import { useLocation } from "@/context/LocationContext";
import {
  fetchNearbyServices,
  OverpassPlace,
  ServiceType,
  SERVICE_CONFIG,
  formatDistance,
} from "@/lib/overpass";
import { formatCacheAge } from "@/lib/cache";
import {
  RefreshCw,
  AlertTriangle,
  Phone,
  Navigation,
  X,
  Layers,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_TYPES: ServiceType[] = [
  "hospital",
  "police",
  "ambulance",
  "fire_station",
];

export default function MapPage() {
  const location = useLocation();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);

  const [places, setPlaces] = useState<OverpassPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<OverpassPlace | null>(null);
  const [activeTypes, setActiveTypes] = useState<ServiceType[]>(DEFAULT_TYPES);
  const [showFilters, setShowFilters] = useState(false);
  const [cacheInfo, setCacheInfo] = useState<{ fromCache: boolean; ageMs?: number } | null>(null);

  const mapInitialized = useRef(false);

  useEffect(() => {
    if (!location.lat || !location.lng || mapInitialized.current) return;
    mapInitialized.current = true;

    import("leaflet").then((L) => {
      if (!mapContainerRef.current || mapRef.current) return;

      const map = L.map(mapContainerRef.current, {
        center: [location.lat!, location.lng!],
        zoom: 14,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const userIcon = L.divIcon({
        html: `<div style="width:16px;height:16px;border-radius:50%;background:#C0392B;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`,
        className: "",
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      L.marker([location.lat!, location.lng!], { icon: userIcon })
        .addTo(map)
        .bindPopup("<strong style='font-size:13px'>You are here</strong>");

      if (location.accuracy) {
        L.circle([location.lat!, location.lng!], {
          radius: location.accuracy,
          color: "#C0392B",
          fillColor: "#C0392B",
          fillOpacity: 0.08,
          weight: 1,
        }).addTo(map);
      }

      mapRef.current = map;
    });

    return () => {
      if (mapRef.current) {
        (mapRef.current as { remove: () => void }).remove();
        mapRef.current = null;
        mapInitialized.current = false;
      }
    };
  }, [location.lat, location.lng]);

  // Fetch & plot markers whenever types change
  useEffect(() => {
    if (!location.lat || !location.lng || !mapRef.current) return;
    if (activeTypes.length === 0) return;

    setLoading(true);
    setError(null);

    fetchNearbyServices(location.lat, location.lng, activeTypes, 5000)
      .then((result) => {
        setPlaces(result.places);
        setCacheInfo({ fromCache: result.fromCache, ageMs: result.cacheAgeMs });

        import("leaflet").then((L) => {
          if (!mapRef.current) return;

          markersRef.current.forEach((m) =>
            (m as { remove: () => void }).remove()
          );
          markersRef.current = [];

          result.places.forEach((place) => {
            const config = SERVICE_CONFIG[place.type];
            const icon = L.divIcon({
              html: `<div style="
                width:36px;height:36px;border-radius:10px;
                background:${config.markerColor};
                display:flex;align-items:center;justify-content:center;
                font-size:18px;
                box-shadow:0 3px 10px rgba(0,0,0,0.30);
                border:2.5px solid white;
                cursor:pointer;
              ">${config.icon}</div>`,
              className: "",
              iconSize: [36, 36],
              iconAnchor: [18, 18],
            });

            const marker = L.marker([place.lat, place.lon], { icon }).addTo(
              mapRef.current as Parameters<typeof L.marker>[1] & object
            );
            marker.on("click", () => setSelectedPlace(place));
            markersRef.current.push(marker);
          });
        });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.lat, location.lng, activeTypes, mapRef.current]);

  const toggleType = (type: ServiceType) => {
    setActiveTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  if (!location.lat && !location.loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-6 text-center gap-4">
        <AlertTriangle className="w-12 h-12 text-primary/40" />
        <p className="text-sm text-muted-foreground">
          Location access is required to show the map.
        </p>
        <button
          onClick={location.retry}
          className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium"
        >
          Enable Location
        </button>
      </div>
    );
  }

  if (location.loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-3">
        <RefreshCw className="w-6 h-6 text-primary animate-spin" />
        <p className="text-sm text-muted-foreground">Getting your location...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-112px)]">
      {/* Offline cache banner */}
      {cacheInfo?.fromCache && (
        <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 flex items-center gap-2 shrink-0">
          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <p className="text-xs text-amber-800">
            Showing saved data from{" "}
            {cacheInfo.ageMs !== undefined
              ? formatCacheAge(cacheInfo.ageMs)
              : "earlier"}
          </p>
        </div>
      )}

      {/* Map */}
      <div className="relative flex-1">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-background/95 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2 text-xs font-medium shadow-md z-[1000]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-primary" />
            Searching...
          </div>
        )}

        {/* Error overlay */}
        {error && (
          <div className="absolute top-3 left-3 right-3 z-[1000] bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <p className="text-xs text-red-700 flex-1">{error}</p>
            <button onClick={() => setError(null)}>
              <X className="w-4 h-4 text-red-400" />
            </button>
          </div>
        )}

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="absolute top-3 right-3 z-[1000] bg-background border border-border rounded-lg p-2.5 shadow-md"
        >
          <Layers className="w-4 h-4 text-foreground" />
        </button>

        {/* Filter Panel */}
        {showFilters && (
          <div className="absolute top-14 right-3 z-[1000] bg-background border border-border rounded-xl shadow-lg p-3 w-52">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Show On Map
            </p>
            <div className="space-y-1">
              {(
                [
                  "hospital",
                  "police",
                  "ambulance",
                  "fire_station",
                  "towing",
                  "fuel",
                  "pharmacy",
                  "puncture",
                ] as ServiceType[]
              ).map((type) => {
                const config = SERVICE_CONFIG[type];
                const active = activeTypes.includes(type);
                return (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={cn(
                      "w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-medium transition-all",
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    <span>{config.icon}</span>
                    <span>{config.label.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Place Detail Card — always shows both buttons */}
        {selectedPlace && (
          <div className="absolute bottom-0 left-0 right-0 z-[1000] bg-background border-t border-border shadow-lg rounded-t-2xl">
            <div className="flex items-start gap-3 p-3.5">
              <div
                className={cn(
                  "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-2xl",
                  SERVICE_CONFIG[selectedPlace.type].color
                )}
              >
                {SERVICE_CONFIG[selectedPlace.type].icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{selectedPlace.name}</p>
                <p className="text-xs text-muted-foreground">
                  {SERVICE_CONFIG[selectedPlace.type].label}
                </p>
                {selectedPlace.distance !== undefined && (
                  <p className="text-sm font-bold text-primary mt-0.5">
                    {formatDistance(selectedPlace.distance)} away
                  </p>
                )}
                {selectedPlace.address && (
                  <p className="text-xs text-muted-foreground truncate">
                    {selectedPlace.address}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedPlace(null)}
                className="shrink-0 p-1.5 rounded-lg hover:bg-muted"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Always-visible action buttons */}
            <div className="grid grid-cols-2 border-t border-border">
              <button
                onClick={() =>
                  window.open(
                    `https://maps.google.com/?q=${selectedPlace.lat},${selectedPlace.lon}`,
                    "_blank"
                  )
                }
                className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors border-r border-border"
              >
                <Navigation className="w-4 h-4" />
                Directions
              </button>

              {selectedPlace.phone ? (
                <a
                  href={`tel:${selectedPlace.phone}`}
                  className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white bg-primary hover:bg-red-700 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              ) : (
                <button
                  onClick={() =>
                    window.open(
                      `https://maps.google.com/?q=${selectedPlace.lat},${selectedPlace.lon}`,
                      "_blank"
                    )
                  }
                  className="flex items-center justify-center gap-2 py-3.5 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Open Maps
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Summary Strip */}
      {!selectedPlace && (
        <div className="border-t border-border bg-background px-4 py-2.5 flex items-center gap-2 text-xs text-muted-foreground shrink-0">
          <span className="font-semibold text-foreground">
            {places.length} place{places.length !== 1 ? "s" : ""}
          </span>
          found within 5km · tap a pin for details
        </div>
      )}
    </div>
  );
}
