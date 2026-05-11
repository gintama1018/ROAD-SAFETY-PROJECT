export default function Slide3Solution() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />

      <div className="pl-[9vw] pt-[8vh] h-full flex flex-col">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[1.5vh]">
          Our Solution
        </p>

        <h2 className="font-display font-black text-[4.5vw] text-text tracking-tight leading-none mb-[1.5vh] text-balance">
          One App. Any Accident. Anywhere.
        </h2>

        <div className="w-[10vw] h-[0.4vh] bg-primary mb-[3.5vh]" />

        <div className="flex gap-[4vw] flex-1 pr-[8vw] pb-[6vh]">
          <div className="flex-1 flex flex-col justify-start">
            <p className="font-body text-[2vw] leading-relaxed" style={{ color: "rgba(240,237,232,0.82)" }}>
              ROADSoS is a mobile-first, location-aware web app that gives accident victims and bystanders immediate access to nearby emergency services — with or without internet.
            </p>

            <p className="font-body text-[2vw] leading-relaxed mt-[2.5vh]" style={{ color: "rgba(240,237,232,0.82)" }}>
              It uses real GPS coordinates, live OpenStreetMap data, and an offline cache so the most critical information is always available, even in remote low-signal areas.
            </p>

            <p className="font-body text-[1.8vw] mt-[3vh] text-muted">
              No account. No API key. No internet required after first load.
            </p>
          </div>

          <div className="w-[32vw] flex flex-col gap-[1.5vh]">
            <div className="bg-surface border border-primary/30 px-[2.5vw] py-[1.8vh]">
              <p className="font-display font-bold text-[2vw] text-primary tracking-wide">Emergency SOS</p>
              <p className="font-body text-[1.7vw] text-muted mt-[0.4vh]">GPS coordinates + Plus Code copied to clipboard in one tap</p>
            </div>
            <div className="bg-surface border border-accent/25 px-[2.5vw] py-[1.8vh]">
              <p className="font-display font-bold text-[2vw] text-accent tracking-wide">Live Service Map</p>
              <p className="font-body text-[1.7vw] text-muted mt-[0.4vh]">OpenStreetMap with real-time nearby service pins</p>
            </div>
            <div className="bg-surface border border-primary/20 px-[2.5vw] py-[1.8vh]">
              <p className="font-display font-bold text-[2vw] tracking-wide" style={{ color: "rgba(240,237,232,0.78)" }}>Nearby Finder + Contacts</p>
              <p className="font-body text-[1.7vw] text-muted mt-[0.4vh]">8 service types, 12+ countries, one-tap call</p>
            </div>
            <div className="bg-surface border px-[2.5vw] py-[1.8vh]" style={{ borderColor: "rgba(240,237,232,0.1)" }}>
              <p className="font-display font-bold text-[2vw] tracking-wide" style={{ color: "rgba(240,237,232,0.55)" }}>First Aid Guide</p>
              <p className="font-body text-[1.7vw] text-muted mt-[0.4vh]">CPR, bleeding, spinal — fully offline, zero network</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
