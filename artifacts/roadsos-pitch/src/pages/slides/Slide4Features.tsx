export default function Slide4Features() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />

      <div className="pl-[9vw] pr-[8vw] pt-[7vh]">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[1.5vh]">
          Core Capabilities
        </p>
        <h2 className="font-display font-black text-[4.2vw] text-text tracking-tight leading-none mb-[3.5vh]">
          Five Integrated Tools
        </h2>

        <div className="grid grid-cols-3 gap-[1.8vw]">
          <div className="bg-surface border border-primary/35 px-[2vw] py-[2.2vh]">
            <p className="font-display font-bold text-[1.8vw] text-primary tracking-wide uppercase mb-[0.8vh]">01 — Emergency SOS</p>
            <p className="font-body text-[1.8vw] leading-snug" style={{ color: "rgba(240,237,232,0.80)" }}>
              One-tap copy of your GPS coordinates, Plus Code, and Google Maps link — pre-formatted for responders.
            </p>
          </div>

          <div className="bg-surface border border-primary/35 px-[2vw] py-[2.2vh]">
            <p className="font-display font-bold text-[1.8vw] text-primary tracking-wide uppercase mb-[0.8vh]">02 — Live Map</p>
            <p className="font-body text-[1.8vw] leading-snug" style={{ color: "rgba(240,237,232,0.80)" }}>
              Leaflet + OpenStreetMap shows nearby hospitals, police, ambulance, fire stations and more as real-time pins.
            </p>
          </div>

          <div className="bg-surface border border-accent/30 px-[2vw] py-[2.2vh]">
            <p className="font-display font-bold text-[1.8vw] text-accent tracking-wide uppercase mb-[0.8vh]">03 — Nearby Finder</p>
            <p className="font-body text-[1.8vw] leading-snug" style={{ color: "rgba(240,237,232,0.80)" }}>
              8 service types. 2–20 km radius control. Sorted by distance. Directions and one-tap call on every result.
            </p>
          </div>

          <div className="bg-surface border border-accent/25 px-[2vw] py-[2.2vh]">
            <p className="font-display font-bold text-[1.8vw] text-accent tracking-wide uppercase mb-[0.8vh]">04 — Emergency Contacts</p>
            <p className="font-body text-[1.8vw] leading-snug" style={{ color: "rgba(240,237,232,0.80)" }}>
              Country-specific emergency numbers for 12+ nations including Nigeria, UK, US, India, Kenya, UAE and more.
            </p>
          </div>

          <div className="bg-surface border px-[2vw] py-[2.2vh]" style={{ borderColor: "rgba(240,237,232,0.15)" }}>
            <p className="font-display font-bold text-[1.8vw] tracking-wide uppercase mb-[0.8vh]" style={{ color: "rgba(240,237,232,0.65)" }}>05 — First Aid Guide</p>
            <p className="font-body text-[1.8vw] leading-snug" style={{ color: "rgba(240,237,232,0.80)" }}>
              CPR, severe bleeding, spinal injury, unconscious driver, vehicle fire — step-by-step, fully offline.
            </p>
          </div>

          <div className="bg-primary/10 border border-primary/20 px-[2vw] py-[2.2vh] flex flex-col justify-center">
            <p className="font-display font-black text-[3.5vw] text-primary leading-none">8</p>
            <p className="font-body text-[1.8vw] text-muted mt-[0.5vh]">service types tracked globally via OpenStreetMap</p>
            <p className="font-display font-black text-[3.5vw] text-accent leading-none mt-[1.5vh]">12+</p>
            <p className="font-body text-[1.8vw] text-muted mt-[0.5vh]">countries with direct-dial emergency numbers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
