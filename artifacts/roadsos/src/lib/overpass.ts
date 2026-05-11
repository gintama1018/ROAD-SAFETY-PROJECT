import { saveToCache, getFromCache } from "./cache";

export interface OverpassPlace {
  id: number;
  lat: number;
  lon: number;
  tags: Record<string, string>;
  type: ServiceType;
  name: string;
  distance?: number;
  phone?: string;
  address?: string;
}

export type ServiceType =
  | "hospital"
  | "police"
  | "ambulance"
  | "fire_station"
  | "towing"
  | "fuel"
  | "pharmacy"
  | "puncture";

export const SERVICE_CONFIG: Record<
  ServiceType,
  {
    label: string;
    color: string;
    markerColor: string;
    icon: string;
    query: string;
  }
> = {
  hospital: {
    label: "Hospital / Trauma Centre",
    color: "bg-red-600",
    markerColor: "#C0392B",
    icon: "🏥",
    query: `
      node["amenity"="hospital"]({{bbox}});
      way["amenity"="hospital"]({{bbox}});
      node["amenity"="clinic"]({{bbox}});
      node["healthcare"="hospital"]({{bbox}});
    `,
  },
  police: {
    label: "Police Station",
    color: "bg-slate-700",
    markerColor: "#374151",
    icon: "🚔",
    query: `
      node["amenity"="police"]({{bbox}});
      way["amenity"="police"]({{bbox}});
    `,
  },
  ambulance: {
    label: "Ambulance / EMS",
    color: "bg-orange-600",
    markerColor: "#EA580C",
    icon: "🚑",
    query: `
      node["emergency"="ambulance_station"]({{bbox}});
      way["emergency"="ambulance_station"]({{bbox}});
      node["amenity"="ambulance_station"]({{bbox}});
    `,
  },
  fire_station: {
    label: "Fire Station",
    color: "bg-amber-600",
    markerColor: "#D97706",
    icon: "🚒",
    query: `
      node["amenity"="fire_station"]({{bbox}});
      way["amenity"="fire_station"]({{bbox}});
    `,
  },
  towing: {
    label: "Towing / Car Repair",
    color: "bg-stone-600",
    markerColor: "#78716C",
    icon: "🚗",
    query: `
      node["shop"="car_repair"]({{bbox}});
      way["shop"="car_repair"]({{bbox}});
      node["service"="vehicle:rescue"]({{bbox}});
    `,
  },
  fuel: {
    label: "Fuel Station",
    color: "bg-yellow-600",
    markerColor: "#CA8A04",
    icon: "⛽",
    query: `
      node["amenity"="fuel"]({{bbox}});
      way["amenity"="fuel"]({{bbox}});
    `,
  },
  pharmacy: {
    label: "Pharmacy",
    color: "bg-green-700",
    markerColor: "#15803D",
    icon: "💊",
    query: `
      node["amenity"="pharmacy"]({{bbox}});
      way["amenity"="pharmacy"]({{bbox}});
    `,
  },
  puncture: {
    label: "Puncture / Tyre Shop",
    color: "bg-neutral-600",
    markerColor: "#525252",
    icon: "🔧",
    query: `
      node["shop"="tyres"]({{bbox}});
      way["shop"="tyres"]({{bbox}});
      node["shop"="bicycle"]({{bbox}});
    `,
  },
};

function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function getBboxFromCenter(lat: number, lon: number, radiusMeters: number) {
  const deg = radiusMeters / 111320;
  return `${lat - deg},${lon - deg * 1.5},${lat + deg},${lon + deg * 1.5}`;
}

export interface FetchResult {
  places: OverpassPlace[];
  fromCache: boolean;
  cacheAgeMs?: number;
}

export async function fetchNearbyServices(
  lat: number,
  lon: number,
  types: ServiceType[],
  radiusMeters = 5000
): Promise<FetchResult> {
  const cacheKey = `nearby:${lat.toFixed(3)},${lon.toFixed(3)}:${types.sort().join(",")}:${radiusMeters}`;

  const doFetch = async (): Promise<OverpassPlace[]> => {
    const bbox = getBboxFromCenter(lat, lon, radiusMeters);
    const queries = types.flatMap((type) =>
      SERVICE_CONFIG[type].query
        .trim()
        .split("\n")
        .map((line) => line.trim().replace("{{bbox}}", bbox))
        .filter(Boolean)
    );
    const body = `[out:json][timeout:25];(${queries.join("")});out center;`;
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    if (!res.ok) throw new Error("Overpass API error");
    const data = await res.json();

    return ((data.elements || []) as Record<string, unknown>[])
      .map((el) => {
        const elLat =
          typeof el.lat === "number"
            ? el.lat
            : (el.center as Record<string, number>)?.lat;
        const elLon =
          typeof el.lon === "number"
            ? el.lon
            : (el.center as Record<string, number>)?.lon;
        if (!elLat || !elLon) return null;
        const tags = (el.tags as Record<string, string>) || {};
        const type = detectType(tags, types);
        if (!type) return null;
        return {
          id: el.id as number,
          lat: elLat,
          lon: elLon,
          tags,
          type,
          name: tags.name || tags["name:en"] || SERVICE_CONFIG[type].label,
          distance: haversineDistance(lat, lon, elLat, elLon),
          phone:
            tags.phone ||
            tags["contact:phone"] ||
            tags["emergency:phone"] ||
            undefined,
          address: [
            tags["addr:housenumber"],
            tags["addr:street"],
            tags["addr:city"],
          ]
            .filter(Boolean)
            .join(", ") || undefined,
        } satisfies OverpassPlace;
      })
      .filter(Boolean)
      .sort((a, b) => (a!.distance ?? 0) - (b!.distance ?? 0)) as OverpassPlace[];
  };

  try {
    const places = await doFetch();
    await saveToCache(cacheKey, places);
    return { places, fromCache: false };
  } catch {
    const cached = await getFromCache<OverpassPlace[]>(cacheKey);
    if (cached) {
      return { places: cached.data, fromCache: true, cacheAgeMs: cached.ageMs };
    }
    throw new Error(
      "No internet connection and no cached data available for this search."
    );
  }
}

function detectType(
  tags: Record<string, string>,
  preferredTypes: ServiceType[]
): ServiceType | null {
  if (
    preferredTypes.includes("hospital") &&
    (tags.amenity === "hospital" ||
      tags.amenity === "clinic" ||
      tags.healthcare === "hospital")
  )
    return "hospital";
  if (preferredTypes.includes("police") && tags.amenity === "police")
    return "police";
  if (
    preferredTypes.includes("ambulance") &&
    (tags.emergency === "ambulance_station" ||
      tags.amenity === "ambulance_station")
  )
    return "ambulance";
  if (
    preferredTypes.includes("fire_station") &&
    tags.amenity === "fire_station"
  )
    return "fire_station";
  if (
    preferredTypes.includes("towing") &&
    (tags.shop === "car_repair" || tags.service === "vehicle:rescue")
  )
    return "towing";
  if (
    preferredTypes.includes("puncture") &&
    (tags.shop === "tyres" || tags.shop === "bicycle")
  )
    return "puncture";
  if (preferredTypes.includes("fuel") && tags.amenity === "fuel") return "fuel";
  if (preferredTypes.includes("pharmacy") && tags.amenity === "pharmacy")
    return "pharmacy";
  return null;
}
