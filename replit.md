# ROADSoS

A location-based emergency response tool that helps road accident victims quickly find nearby trauma centres, ambulances, police stations, towing services, and emergency contacts globally.

## Run & Operate

- `pnpm --filter @workspace/roadsos run dev` — run the frontend (Vite)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4
- Map: Leaflet + OpenStreetMap (no API key required)
- Data: Overpass API (real-time OSM data for nearby services)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/roadsos/src/` — React frontend
  - `pages/Home.tsx` — SOS landing with quick-action grid
  - `pages/MapPage.tsx` — Leaflet map with nearby service pins
  - `pages/NearbyPage.tsx` — List view with type filters and radius selector
  - `pages/ContactsPage.tsx` — Emergency contacts by country
  - `context/LocationContext.tsx` — GPS location state
  - `lib/overpass.ts` — Overpass API integration for finding nearby services
  - `lib/emergencyContacts.ts` — Emergency numbers for 12+ countries
- `artifacts/api-server/src/` — Express backend
- `lib/api-spec/openapi.yaml` — API contract
- `lib/db/src/schema/` — Database schema

## Architecture decisions

- Uses Overpass API (OpenStreetMap) for live service discovery — no API key, global coverage
- Browser Geolocation API for real-time positioning
- Leaflet with dynamic import to avoid SSR issues
- No blue/purple/neon in UI — red/charcoal/amber emergency palette
- Mobile-first layout, max-width 448px, bottom navigation

## Product

ROADSoS provides:
1. **SOS Button** — copies your GPS coordinates for sharing with responders
2. **Live Map** — interactive map showing nearby emergency services
3. **Nearby List** — filtered list of hospitals, police, ambulances, towing, etc. with directions and call links
4. **Emergency Contacts** — country-specific emergency numbers with one-tap dialing (12+ countries)
5. **Accident Guide** — step-by-step guidance for what to do at an accident scene

## User preferences

- No blue, purple, or neon colors in UI
- Emergency palette: deep red (#C0392B), charcoal, amber
- Well-optimized UX, not "vibe coded"
- Mobile-first, clean and professional design

## Gotchas

- Leaflet must be dynamically imported to avoid SSR issues with `window`
- Overpass API can be slow in high-traffic periods — consider caching results
- Location accuracy varies by device and environment; show accuracy radius

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
