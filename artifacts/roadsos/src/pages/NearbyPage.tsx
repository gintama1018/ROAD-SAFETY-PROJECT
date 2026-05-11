import { useState, useEffect } from "react";
import { useSearch } from "wouter";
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
  Phone,
  Navigation,
  AlertTriangle,
  Clock,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ALL_TYPES: ServiceType[] = [
  "hospital",
  "police",
  "ambulance",
  "fire_station",
  "towing",
  "fuel",
  "pharmacy",
  "puncture",
];

export default function NearbyPage() {
  const location = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialType = params.get("type") as ServiceType | null;

  const [selectedTypes, setSelectedTypes] = useState<ServiceType[]>(
    initialType ? [initialType] : ALL_TYPES.slice(0, 4)
  );
  const [places, setPlaces] = useState<OverpassPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [radius, setRadius] = useState(5000);
  const [cacheInfo, setCacheInfo] = useState<{ fromCache: boolean; ageMs?: number } | null>(null);

  const toggleType = (type: ServiceType) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  const doFetch = () => {
    if (!location.lat || !location.lng) return;
    if (selectedTypes.length === 0) return;
    setLoading(true);
    setError(null);
    fetchNearbyServices(location.lat, location.lng, selectedTypes, radius)
      .then((result) => {
        setPlaces(result.places);
        setCacheInfo({ fromCache: result.fromCache, ageMs: result.cacheAgeMs });
      })
      .catch((e) => setError(e.message || "Failed to fetch nearby services"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    doFetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.lat, location.lng, selectedTypes, radius]);

  const openMaps = (place: OverpassPlace) => {
    window.open(`https://maps.google.com/?q=${place.lat},${place.lon}`, "_blank");
  };

  if (!location.lat && !location.loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-6 text-center gap-4">
        <AlertTriangle className="w-12 h-12 text-primary/40" />
        <p className="text-sm text-muted-foreground">
          Location is needed to find nearby services.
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

  return (
    <div className="pb-4">
      {/* Offline Cache Banner */}
      {cacheInfo?.fromCache && (
        <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <p className="text-xs text-amber-800">
            Showing saved data from{" "}
            {cacheInfo.ageMs !== undefined
              ? formatCacheAge(cacheInfo.ageMs)
              : "earlier"}{" "}
            — no signal detected
          </p>
        </div>
      )}

      {/* Filter Chips */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex flex-wrap gap-1.5">
          {ALL_TYPES.map((type) => {
            const config = SERVICE_CONFIG[type];
            const active = selectedTypes.includes(type);
            return (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all border",
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-muted-foreground border-border hover:border-foreground/30"
                )}
              >
                <span>{config.icon}</span>
                <span>{config.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Radius Selector */}
        <div className="flex items-center gap-2 mt-2.5">
          <span className="text-xs text-muted-foreground">Radius:</span>
          {[2000, 5000, 10000, 20000].map((r) => (
            <button
              key={r}
              onClick={() => setRadius(r)}
              className={cn(
                "px-2 py-0.5 rounded text-xs font-medium border transition-all",
                radius === r
                  ? "bg-foreground text-background border-foreground"
                  : "text-muted-foreground border-border hover:border-foreground/30"
              )}
            >
              {r / 1000}km
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 pt-3">
        {location.loading || loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <RefreshCw className="w-6 h-6 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">
              {location.loading
                ? "Getting your location..."
                : "Searching nearby services..."}
            </p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Search failed</p>
              <p className="text-xs mt-0.5 text-red-600">{error}</p>
              <button
                onClick={doFetch}
                className="mt-2 text-xs font-semibold underline"
              >
                Retry
              </button>
            </div>
          </div>
        ) : places.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-2 text-center">
            <Navigation className="w-8 h-8 text-muted-foreground/40" />
            <p className="text-sm font-medium text-muted-foreground">
              No services found nearby
            </p>
            <p className="text-xs text-muted-foreground">
              Try increasing the search radius or selecting more types
            </p>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground mb-3">
              {places.length} service{places.length !== 1 ? "s" : ""} found
              within {radius / 1000}km
            </p>
            <div className="space-y-2">
              {places.map((place) => {
                const config = SERVICE_CONFIG[place.type];
                return (
                  <div
                    key={`${place.type}-${place.id}`}
                    className="rounded-xl border border-border bg-card overflow-hidden"
                  >
                    {/* Info row */}
                    <div className="flex items-center p-3 gap-3">
                      <div
                        className={cn(
                          "shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-xl",
                          config.color
                        )}
                      >
                        {config.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground leading-tight truncate">
                          {place.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {config.label}
                        </p>
                        {place.address && (
                          <p className="text-xs text-muted-foreground truncate">
                            {place.address}
                          </p>
                        )}
                      </div>
                      {place.distance !== undefined && (
                        <span className="shrink-0 text-sm font-bold text-primary">
                          {formatDistance(place.distance)}
                        </span>
                      )}
                    </div>

                    {/* ALWAYS-VISIBLE action row */}
                    <div className="grid grid-cols-2 border-t border-border">
                      <button
                        onClick={() => openMaps(place)}
                        className="flex items-center justify-center gap-1.5 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors border-r border-border"
                      >
                        <Navigation className="w-4 h-4" />
                        Directions
                      </button>

                      {place.phone ? (
                        <a
                          href={`tel:${place.phone}`}
                          className="flex items-center justify-center gap-1.5 py-3 text-sm font-bold text-white bg-primary hover:bg-red-700 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          Call Now
                        </a>
                      ) : (
                        <button
                          onClick={() => openMaps(place)}
                          className="flex items-center justify-center gap-1.5 py-3 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Open Maps
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
