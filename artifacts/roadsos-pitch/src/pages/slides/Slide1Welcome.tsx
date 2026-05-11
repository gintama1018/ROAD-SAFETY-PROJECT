export default function Slide1Welcome() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg flex flex-col justify-center">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />
      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "rgba(192,57,43,0.3)" }} />

      <div className="pl-[10vw] pr-[8vw]">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[2vh]">
          Emergency Response Tool
        </p>

        <h1 className="font-display font-black text-[9.5vw] text-text tracking-tighter leading-none mb-[3vh] text-balance">
          ROADSoS
        </h1>

        <div className="w-[14vw] h-[0.5vh] bg-primary mb-[4vh]" />

        <p className="font-body text-[2.3vw] leading-relaxed max-w-[52vw]" style={{ color: "rgba(240,237,232,0.82)" }}>
          Location-based emergency coordination for road accident victims — globally, even without signal.
        </p>

        <p className="font-body text-[1.6vw] text-muted mt-[5vh] tracking-widest uppercase">
          Hospitals · Police · Ambulance · Towing · First Aid
        </p>
      </div>

      <div className="absolute right-[7vw] top-1/2 -translate-y-1/2 flex flex-col gap-[1.8vh]">
        <div className="w-[19vw] h-[8.5vh] bg-primary/20 border border-primary/40 flex items-center justify-center">
          <span className="font-display font-black text-[2.2vw] text-primary tracking-wider">HOSPITAL</span>
        </div>
        <div className="w-[19vw] h-[8.5vh] bg-accent/15 border border-accent/35 flex items-center justify-center">
          <span className="font-display font-black text-[2.2vw] text-accent tracking-wider">POLICE</span>
        </div>
        <div className="w-[19vw] h-[8.5vh] bg-primary/12 border border-primary/25 flex items-center justify-center">
          <span className="font-display font-black text-[2.2vw] tracking-wider" style={{ color: "rgba(240,237,232,0.65)" }}>AMBULANCE</span>
        </div>
        <div className="w-[19vw] h-[8.5vh] border flex items-center justify-center" style={{ borderColor: "rgba(240,237,232,0.12)", background: "rgba(240,237,232,0.04)" }}>
          <span className="font-display font-black text-[2.2vw] tracking-wider" style={{ color: "rgba(240,237,232,0.35)" }}>TOWING</span>
        </div>
      </div>
    </div>
  );
}
