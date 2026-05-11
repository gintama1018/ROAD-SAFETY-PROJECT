export default function Slide2Problem() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-bg">
      <div className="absolute left-0 top-0 bottom-0 w-[0.6vw] bg-primary" />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh] bg-primary" />

      <div className="pl-[9vw] pr-[8vw] pt-[8vh]">
        <p className="font-body text-[1.6vw] font-medium tracking-[0.35em] text-primary uppercase mb-[1.5vh]">
          The Problem
        </p>

        <h2 className="font-display font-black text-[4.8vw] text-text tracking-tight leading-none mb-[4vh] text-balance">
          Every Second Lost
          <br />
          <span className="text-primary">Costs Lives</span>
        </h2>

        <div className="bg-surface border-l-[0.4vw] border-primary px-[3vw] py-[2.2vh] mb-[4vh] inline-block">
          <p className="font-display font-bold text-[2.2vw] text-text leading-snug">
            1.35 million road deaths annually worldwide
          </p>
          <p className="font-body text-[1.7vw] text-muted mt-[0.8vh]">
            Source: World Health Organization, 2023
          </p>
        </div>

        <div className="space-y-[2.2vh]">
          <div className="flex items-start gap-[2vw]">
            <div className="shrink-0 w-[0.5vw] h-[0.5vw] rounded-full bg-primary mt-[1.1vh]" />
            <p className="font-body text-[2.1vw] leading-snug" style={{ color: "rgba(240,237,232,0.85)" }}>
              Victims cannot quickly locate the nearest trauma centre, ambulance, or police station
            </p>
          </div>
          <div className="flex items-start gap-[2vw]">
            <div className="shrink-0 w-[0.5vw] h-[0.5vw] rounded-full bg-primary mt-[1.1vh]" />
            <p className="font-body text-[2.1vw] leading-snug" style={{ color: "rgba(240,237,232,0.85)" }}>
              Emergency contact numbers differ by country — unknown to bystanders in unfamiliar territory
            </p>
          </div>
          <div className="flex items-start gap-[2vw]">
            <div className="shrink-0 w-[0.5vw] h-[0.5vw] rounded-accent mt-[1.1vh]" />
            <div className="shrink-0 w-[0.5vw] h-[0.5vw] rounded-full bg-accent mt-[1.1vh]" />
            <p className="font-body text-[2.1vw] leading-snug" style={{ color: "rgba(240,237,232,0.85)" }}>
              Low-signal or offline conditions cut off access to digital maps and directories at the worst moment
            </p>
          </div>
        </div>

        <p className="font-body text-[1.7vw] text-muted mt-[4vh] tracking-wide">
          The golden hour — the first 60 minutes after a traumatic injury — is where the outcome is determined.
        </p>
      </div>
    </div>
  );
}
