# ROADSoS — Emergency Response Tool

> **Location-based emergency coordination for road accident victims — globally, offline, and free.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-Overpass_API-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)](https://overpass-api.de)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## What Is ROADSoS?

ROADSoS is a mobile-first progressive web app that helps road accident victims and bystanders take immediate, coordinated action during a road emergency. In the critical minutes after a crash — the "golden hour" where medical outcomes are determined — it gives anyone with a phone instant access to:

- The nearest hospital, police station, ambulance, fire station, towing service, pharmacy, and tyre shop
- One-tap emergency calling with country-specific numbers for 12+ nations
- A shareable location (GPS coordinates + Plus Code + Google Maps link) that works in one tap
- Step-by-step first aid instructions that function with zero internet connection

**No API key. No account. No app store. No cost.**

---

## Screenshots

```
┌─────────────────────────────────────────────────┐
│  ROADSoS                              ● Live     │
├─────────────────────────────────────────────────┤
│  ✓ Location acquired  ±12m accuracy             │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │          🚨 EMERGENCY SOS               │   │
│  │      Copy full location to clipboard    │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌─────────────────────┐                        │
│  │  Plus Code           │  [Copy]               │
│  │  6FR5G9FH+QM         │                       │
│  │  Paste into Google Maps — works offline      │
│  └─────────────────────┘                        │
│                                                 │
│  [Share Location via WhatsApp / SMS]            │
│                                                 │
│  FIND NEAREST                                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│  │  🏥  │ │  🚔  │ │  🚑  │ │  🚒  │           │
│  │Hosp. │ │Police│ │Ambul.│ │ Fire │           │
│  └──────┘ └──────┘ └──────┘ └──────┘           │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│  │  🚗  │ │  🔧  │ │  ⛽  │ │  💊  │           │
│  │Towng.│ │Punct.│ │ Fuel │ │Pharm.│           │
│  └──────┘ └──────┘ └──────┘ └──────┘           │
├─────────────────────────────────────────────────┤
│  [SOS]   [Map]  [Nearby] [Contacts] [First Aid] │
└─────────────────────────────────────────────────┘
```

---

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        ROADSoS Client                         │
│                   (React + Vite + TypeScript)                  │
│                                                              │
│  ┌─────────┐  ┌─────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ SOS     │  │ Map     │  │ Nearby   │  │ Contacts /    │  │
│  │ Screen  │  │ (Leaflet│  │ Finder   │  │ First Aid     │  │
│  │         │  │  + OSM) │  │          │  │               │  │
│  └────┬────┘  └────┬────┘  └────┬─────┘  └───────────────┘  │
│       │             │             │                           │
│  ┌────▼─────────────▼─────────────▼────────────────────────┐ │
│  │                  LocationContext                          │ │
│  │             (Browser Geolocation API)                     │ │
│  └────────────────────────┬─────────────────────────────────┘ │
│                           │ lat, lng                          │
│  ┌────────────────────────▼─────────────────────────────────┐ │
│  │                   lib/overpass.ts                         │ │
│  │         fetchNearbyServices(lat, lng, types, radius)      │ │
│  └──────────┬───────────────────────────────────────────────┘ │
│             │                                                 │
│    ┌────────┴────────┐                                        │
│    │ Network OK?      │                                        │
│    └──┬──────────┬───┘                                        │
│       │ YES      │ NO                                         │
│       ▼          ▼                                            │
│  ┌─────────┐  ┌────────────────────────────────────────────┐  │
│  │Overpass │  │  lib/cache.ts  (IndexedDB)                 │  │
│  │  API    │  │  getFromCache(key) → stale data + age      │  │
│  │(live OSM│  │  Shows amber banner: "Saved X mins ago"    │  │
│  │  data)  │  └────────────────────────────────────────────┘  │
│  └────┬────┘                                                   │
│       │ success                                                │
│  ┌────▼────────────────────────────────────────────────────┐  │
│  │  saveToCache(key, data)  →  IndexedDB persisted         │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  lib/plusCode.ts  (pure math, fully offline)            │  │
│  │  encodePlusCode(lat, lng) → "6FR5G9FH+QM"              │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

### Data Sources

| Source | Used For | Cost | API Key |
|---|---|---|---|
| Browser Geolocation API | GPS coordinates | Free | None |
| Overpass API (OSM) | Nearby service discovery | Free | None |
| OpenStreetMap / Leaflet | Map tiles + rendering | Free | None |
| IndexedDB (browser) | Offline data persistence | Free | None |
| Plus Code algorithm | GPS → human-readable code | Free | None |
| Hardcoded JSON | Emergency contacts, First Aid | N/A | N/A |

---

## Features

### 1. Emergency SOS
- Tap once to copy a pre-formatted emergency message containing your GPS coordinates, Plus Code, and a Google Maps deep link
- Message is ready to paste into any call, WhatsApp message, or SMS

### 2. Plus Code (Offline Location Code)
- Converts raw GPS coordinates to a short human-readable string (e.g. `6FR5G9FH+QM`) using a pure-math algorithm — **no network call, works in a tunnel**
- Dispatchers can paste it directly into Google Maps or Apple Maps

### 3. Share Location
- Single tap to open WhatsApp (or native share sheet) with a pre-written emergency message
- Falls back to SMS if WhatsApp is unavailable

### 4. Live Map
- Leaflet + OpenStreetMap renders an interactive map centred on your GPS position
- Accuracy radius circle drawn around your position
- 8 service types shown as colour-coded pins
- Tap any pin to reveal name, distance, Directions, and Call buttons

### 5. Nearby Finder
- Powered by the Overpass API for real-time OpenStreetMap data
- Filters: hospital, police, ambulance, fire station, towing, fuel, pharmacy, puncture/tyre
- Radius control: 2 km, 5 km, 10 km, 20 km
- Results sorted by walking/driving distance
- Every card shows a **Directions** button and a **Call Now** button — always visible, no scrolling required

### 6. Emergency Contacts
- 12+ countries: Nigeria, United States, United Kingdom, India, South Africa, Kenya, Ghana, Canada, Australia, Germany, France, UAE
- One-tap dialling via `tel:` links
- Universal 112 number shown prominently with explanation

### 7. Offline Cache
- Every successful Overpass API fetch is saved to IndexedDB, keyed by location + service types + radius
- On next launch with no signal, stale data is shown with an amber banner: "Showing saved data from X mins ago"
- Cache is automatically refreshed the moment connectivity returns

### 8. First Aid Quick Reference (Fully Offline)
- 5 expandable cards, hardcoded — **zero network dependency**
  - How to perform CPR
  - How to control severe bleeding
  - What to do if spinal injury is suspected
  - How to handle an unconscious driver in a vehicle
  - What to do if the vehicle is on fire
- Numbered steps, plain language, urgency badges
- Loads instantly even in airplane mode

---

## Getting Started

### Prerequisites

- Node.js 20+ 
- pnpm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/roadsos.git
cd roadsos

# Install all workspace dependencies
pnpm install

# Start the frontend dev server
pnpm --filter @workspace/roadsos run dev

# Start the API server (optional — frontend works standalone)
pnpm --filter @workspace/api-server run dev
```

The app will be available at `http://localhost:PORT` (port is assigned automatically).

### Production Build

```bash
# Typecheck all packages
pnpm run typecheck

# Build all packages
pnpm run build
```

---

## Project Structure

```
roadsos/
├── artifacts/
│   ├── roadsos/                    # Frontend (React + Vite)
│   │   └── src/
│   │       ├── pages/
│   │       │   ├── Home.tsx        # SOS + quick actions + accident guide
│   │       │   ├── MapPage.tsx     # Leaflet map with service pins
│   │       │   ├── NearbyPage.tsx  # Filtered list with radius control
│   │       │   ├── ContactsPage.tsx# Emergency numbers by country
│   │       │   └── FirstAidPage.tsx# Offline first aid guides
│   │       ├── context/
│   │       │   └── LocationContext.tsx  # GPS state, retry logic
│   │       ├── components/
│   │       │   └── Layout.tsx      # Header + 5-tab bottom navigation
│   │       └── lib/
│   │           ├── overpass.ts     # Overpass API + IndexedDB integration
│   │           ├── cache.ts        # IndexedDB read/write/age utilities
│   │           ├── plusCode.ts     # Plus Code encoder (pure math, offline)
│   │           └── emergencyContacts.ts  # Country contact data
│   └── api-server/                 # Express 5 backend (optional)
├── lib/
│   ├── api-spec/                   # OpenAPI contract
│   └── db/                         # Drizzle ORM schema
├── pnpm-workspace.yaml
└── README.md
```

---

## Evaluation Criteria Coverage

| Criterion | Implementation |
|---|---|
| **Reliability and data accuracy** | OpenStreetMap via Overpass API — community-maintained, globally accurate, real-time |
| **Number of contacts fetched** | 8 service categories × dynamic radius up to 20 km; 12+ country contact directories |
| **Offline functionality** | IndexedDB cache, Plus Code algorithm, hardcoded first aid content, hardcoded contacts |
| **Innovation** | Plus Code offline conversion, WhatsApp pre-filled share, IndexedDB cache with age display |
| **Information integration across countries** | Emergency numbers for Nigeria, US, UK, India, South Africa, Kenya, Ghana, Germany, France, UAE, Canada, Australia |

---

## Technology Choices

### Why Overpass API (not Google Maps)?
- No API key, no billing, no rate limits at small scale
- OpenStreetMap has better coverage of hospitals and emergency services in Africa and developing regions than Google Maps
- Real-time — data reflects OSM contributions within minutes

### Why IndexedDB (not localStorage)?
- localStorage has a 5 MB cap and blocks the main thread
- IndexedDB is asynchronous, has no practical size limit, and survives browser restarts
- Appropriate for storing structured service data with timestamps

### Why Plus Codes (not what3words)?
- Plus Code is an open standard from Google, free with no API
- The conversion is pure mathematics — implementable offline in ~30 lines of code
- Every smartphone with Google Maps can resolve a Plus Code without cellular data

### Why Leaflet (not Mapbox)?
- No API key, no billing
- Works with OpenStreetMap tiles which are also free
- Lightweight (~140 KB) vs Mapbox GL JS (~3 MB)

---

## Offline Strategy

```
App Launch
    │
    ├── Geolocation API → GPS fix
    │
    ├── Overpass API request
    │       │
    │       ├── SUCCESS → save to IndexedDB → render results
    │       │
    │       └── FAIL (no signal) → read from IndexedDB
    │                   │
    │                   ├── Data found → render with amber banner
    │                   │              "Showing saved data from X min ago"
    │                   │
    │                   └── No data → show clear error + retry button
    │
    ├── Plus Code → encodePlusCode(lat, lng) → pure math, always works
    │
    └── First Aid → hardcoded JSX → always available
```

---

## Contributing

Contributions are welcome. Please:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

### Development Standards
- TypeScript strict mode enforced
- All data-fetching functions must handle offline gracefully
- No paid external API dependencies — keep it free globally
- Mobile-first, max-width 448px UI

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

## Acknowledgements

- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) — the map data
- [Overpass API](https://overpass-api.de) — real-time OSM queries
- [Leaflet](https://leafletjs.com) — open-source map library
- [Open Location Code](https://github.com/google/open-location-code) — Plus Code specification
- [World Health Organization](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) — road safety statistics
