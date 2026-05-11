export default function Slide7ThankYou() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg flex flex-col justify-center">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />
      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "rgba(192,57,43,0.3)" }} />

      <div className="pl-[10vw] pr-[8vw]">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[2.5vh]">
          ROADSoS — Emergency Response Tool
        </p>

        <h1 className="font-display font-black text-[8.5vw] text-text tracking-tighter leading-none mb-[3.5vh]">
          Thank You
        </h1>

        <div className="w-[14vw] h-[0.5vh] bg-primary mb-[4vh]" />

        <p className="font-body text-[2.2vw] leading-relaxed max-w-[50vw]" style={{ color: "rgba(240,237,232,0.78)" }}>
          Built to reduce the time between an accident and a response — globally, offline, and free.
        </p>

        <div className="mt-[6vh] flex flex-col gap-[1.5vh]">
          <p className="font-body text-[1.8vw] text-muted">
            SOS · Map · Nearby · Contacts · First Aid
          </p>
          <p className="font-display font-bold text-[1.8vw] tracking-wide" style={{ color: "rgba(240,237,232,0.45)" }}>
            React · TypeScript · Leaflet · Overpass API · IndexedDB · Plus Codes
          </p>
        </div>
      </div>

      <div className="absolute right-[7vw] top-1/2 -translate-y-1/2 text-right">
        <p className="font-display font-black text-[12vw] leading-none" style={{ color: "rgba(192,57,43,0.08)" }}>
          SOS
        </p>
      </div>
    </div>
  );
}
