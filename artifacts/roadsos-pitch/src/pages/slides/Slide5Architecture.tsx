export default function Slide5Architecture() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />

      <div className="pl-[9vw] pr-[8vw] pt-[7vh]">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[1.5vh]">
          Technical Architecture
        </p>
        <h2 className="font-display font-black text-[4.2vw] text-text tracking-tight leading-none mb-[4vh]">
          Built for Reliability
        </h2>

        <div className="flex gap-[5vw]">
          <div className="flex-1">
            <p className="font-body text-[1.6vw] tracking-[0.2em] text-muted uppercase mb-[2.5vh]">Data Flow</p>

            <div className="space-y-[1.2vh]">
              <div className="bg-surface border-l-[0.35vw] border-primary px-[2vw] py-[1.5vh]">
                <p className="font-display font-bold text-[1.9vw] text-primary">Browser Geolocation API</p>
                <p className="font-body text-[1.7vw] text-muted mt-[0.3vh]">High-accuracy GPS · real-time · accuracy radius displayed</p>
              </div>

              <div className="flex items-center gap-[1vw] pl-[1vw]">
                <div className="w-[0.3vw] h-[2vh] bg-primary/40" />
                <p className="font-body text-[1.6vw] text-muted">coordinates passed to</p>
              </div>

              <div className="bg-surface border-l-[0.35vw] border-accent px-[2vw] py-[1.5vh]">
                <p className="font-display font-bold text-[1.9vw] text-accent">Overpass API (OpenStreetMap)</p>
                <p className="font-body text-[1.7vw] text-muted mt-[0.3vh]">Real-time service discovery · global · no API key required</p>
              </div>

              <div className="flex items-center gap-[1vw] pl-[1vw]">
                <div className="w-[0.3vw] h-[2vh] bg-accent/40" />
                <p className="font-body text-[1.6vw] text-muted">results cached to</p>
              </div>

              <div className="bg-surface border-l-[0.35vw] border px-[2vw] py-[1.5vh]" style={{ borderColor: "rgba(240,237,232,0.2)" }}>
                <p className="font-display font-bold text-[1.9vw] text-text">IndexedDB Offline Cache</p>
                <p className="font-body text-[1.7vw] text-muted mt-[0.3vh]">Persists last fetch · auto-restored on no signal · age shown</p>
              </div>
            </div>
          </div>

          <div className="w-[30vw]">
            <p className="font-body text-[1.6vw] tracking-[0.2em] text-muted uppercase mb-[2.5vh]">Tech Stack</p>

            <div className="space-y-[1.5vh]">
              <div className="flex items-center gap-[1.5vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0 mt-[0.2vh]" />
                <div>
                  <p className="font-display font-bold text-[1.9vw] text-text">React + Vite + TypeScript</p>
                  <p className="font-body text-[1.6vw] text-muted">Frontend framework</p>
                </div>
              </div>
              <div className="flex items-center gap-[1.5vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-primary shrink-0 mt-[0.2vh]" />
                <div>
                  <p className="font-display font-bold text-[1.9vw] text-text">Leaflet + OpenStreetMap</p>
                  <p className="font-body text-[1.6vw] text-muted">Interactive map, no API key</p>
                </div>
              </div>
              <div className="flex items-center gap-[1.5vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-accent shrink-0 mt-[0.2vh]" />
                <div>
                  <p className="font-display font-bold text-[1.9vw] text-text">Overpass API</p>
                  <p className="font-body text-[1.6vw] text-muted">Live OSM data for nearby services</p>
                </div>
              </div>
              <div className="flex items-center gap-[1.5vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-accent shrink-0 mt-[0.2vh]" />
                <div>
                  <p className="font-display font-bold text-[1.9vw] text-text">IndexedDB</p>
                  <p className="font-body text-[1.6vw] text-muted">Offline-first data persistence</p>
                </div>
              </div>
              <div className="flex items-center gap-[1.5vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0 mt-[0.2vh]" style={{ background: "rgba(240,237,232,0.4)" }} />
                <div>
                  <p className="font-display font-bold text-[1.9vw] text-text">Plus Code Algorithm</p>
                  <p className="font-body text-[1.6vw] text-muted">Offline GPS-to-address conversion</p>
                </div>
              </div>
              <div className="flex items-center gap-[1.5vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0 mt-[0.2vh]" style={{ background: "rgba(240,237,232,0.4)" }} />
                <div>
                  <p className="font-display font-bold text-[1.9vw] text-text">Tailwind CSS v4</p>
                  <p className="font-body text-[1.6vw] text-muted">Mobile-first, max-width 448px layout</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
