export default function Slide6Differentiators() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />

      <div className="pl-[9vw] pr-[8vw] pt-[7vh]">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[1.5vh]">
          What Sets It Apart
        </p>
        <h2 className="font-display font-black text-[4.2vw] text-text tracking-tight leading-none mb-[5vh]">
          Designed for Real Emergencies
        </h2>

        <div className="grid grid-cols-3 gap-[2.5vw]">
          <div>
            <p className="font-display font-black text-[7vw] text-primary leading-none mb-[1.5vh]">01</p>
            <div className="w-[4vw] h-[0.35vh] bg-primary mb-[2vh]" />
            <p className="font-display font-bold text-[2.3vw] text-text tracking-tight leading-tight mb-[1.5vh]">
              Zero Paid Dependencies
            </p>
            <p className="font-body text-[1.85vw] leading-relaxed" style={{ color: "rgba(240,237,232,0.78)" }}>
              No Google Maps API. No paid service. Runs entirely on OpenStreetMap and browser APIs — free, globally, with no rate limits.
            </p>
          </div>

          <div>
            <p className="font-display font-black text-[7vw] text-accent leading-none mb-[1.5vh]">02</p>
            <div className="w-[4vw] h-[0.35vh] bg-accent mb-[2vh]" />
            <p className="font-display font-bold text-[2.3vw] text-text tracking-tight leading-tight mb-[1.5vh]">
              Genuinely Offline-First
            </p>
            <p className="font-body text-[1.85vw] leading-relaxed" style={{ color: "rgba(240,237,232,0.78)" }}>
              IndexedDB caches all service data. Plus Codes convert GPS offline. First Aid guides are hardcoded. The app works in a tunnel.
            </p>
          </div>

          <div>
            <p className="font-display font-black text-[7vw] leading-none mb-[1.5vh]" style={{ color: "rgba(240,237,232,0.35)" }}>03</p>
            <div className="w-[4vw] h-[0.35vh] mb-[2vh]" style={{ background: "rgba(240,237,232,0.3)" }} />
            <p className="font-display font-bold text-[2.3vw] text-text tracking-tight leading-tight mb-[1.5vh]">
              All Five Criteria Met
            </p>
            <p className="font-body text-[1.85vw] leading-relaxed" style={{ color: "rgba(240,237,232,0.78)" }}>
              Reliability · contacts fetched · offline function · innovation (Plus Codes, First Aid) · cross-country coverage — all addressed in a single build.
            </p>
          </div>
        </div>

        <div className="mt-[4.5vh] pt-[3vh] border-t" style={{ borderColor: "rgba(240,237,232,0.1)" }}>
          <div className="flex gap-[6vw]">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-primary" />
              <p className="font-body text-[1.7vw] text-muted">Works on any device browser</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-primary" />
              <p className="font-body text-[1.7vw] text-muted">No installation required</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent" />
              <p className="font-body text-[1.7vw] text-muted">Global OSM coverage</p>
            </div>
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-accent" />
              <p className="font-body text-[1.7vw] text-muted">Mobile-first, 448px max-width</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
