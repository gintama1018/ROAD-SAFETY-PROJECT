import { useState } from "react";
import { ChevronDown, ChevronUp, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  text: string;
}

interface GuideCard {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  urgency: "critical" | "high" | "medium";
  steps: Step[];
  warning?: string;
}

const FIRST_AID_GUIDES: GuideCard[] = [
  {
    id: "cpr",
    icon: "❤️",
    title: "Performing CPR",
    subtitle: "Person is unresponsive & not breathing",
    urgency: "critical",
    steps: [
      {
        text: "Call emergency services (112 / 911 / 999) immediately before starting CPR.",
      },
      {
        text: "Lay the person flat on their back on a firm surface.",
      },
      {
        text: "Tilt the head back gently to open the airway. Lift the chin.",
      },
      {
        text: "Check for breathing for no more than 10 seconds.",
      },
      {
        text: "Place the heel of one hand on the centre of the chest (lower half of the breastbone). Place your other hand on top and interlock fingers.",
      },
      {
        text: "Push down hard and fast — compress the chest at least 5–6 cm (2 inches) at a rate of 100–120 compressions per minute.",
      },
      {
        text: "After 30 compressions: tilt head, lift chin, pinch the nose, seal your mouth over theirs, and give 2 steady rescue breaths (1 second each).",
      },
      {
        text: "Repeat the cycle of 30 compressions + 2 breaths. Do not stop until emergency services arrive or an AED is available.",
      },
    ],
    warning: "If untrained in rescue breathing, skip breaths and do hands-only CPR — 100–120 chest compressions per minute.",
  },
  {
    id: "bleeding",
    icon: "🩸",
    title: "Severe Bleeding Control",
    subtitle: "Heavy, uncontrolled blood loss",
    urgency: "critical",
    steps: [
      { text: "Call emergency services immediately." },
      { text: "Put on gloves if available. If not, use a plastic bag or layers of cloth as a barrier." },
      { text: "Apply firm, direct pressure on the wound using a clean cloth, bandage, or clothing." },
      { text: "Press continuously without lifting to check the wound — this disrupts clot formation." },
      { text: "If blood soaks through, add more material on top. Do not remove the first layer." },
      { text: "If the wound is on a limb and bleeding is severe, improvise a tourniquet 5–7 cm above the wound. Tighten until bleeding stops. Note the exact time applied." },
      { text: "Keep the person lying down and warm. Elevate the injured limb above heart level if no fracture is suspected." },
      { text: "Monitor for shock: pale skin, rapid breathing, confusion, weakness." },
    ],
    warning: "A tourniquet should be a last resort for life-threatening limb bleeding. Never remove it — leave that to paramedics.",
  },
  {
    id: "spinal",
    icon: "🦴",
    title: "Suspected Spinal Injury",
    subtitle: "High-speed crash or neck/back impact",
    urgency: "critical",
    steps: [
      { text: "Do not move the person unless they are in immediate life-threatening danger (e.g. fire). Movement can cause permanent paralysis." },
      { text: "Call emergency services and clearly state 'possible spinal injury'." },
      { text: "Kneel behind the person's head and hold it still using both hands on either side — maintain the natural position, do not straighten or twist." },
      { text: "Reassure the person. Tell them to stay still and not turn their head." },
      { text: "If the person must be moved urgently, use the 'log roll' method with at least 3 people maintaining head-spine alignment." },
      { text: "Do not remove helmets unless breathing is obstructed and you cannot achieve airway otherwise." },
      { text: "Monitor breathing continuously. If breathing stops, you must begin CPR even if spinal injury is suspected." },
    ],
    warning: "Suspect spinal injury in any high-speed road accident, fall, or if the person complains of neck/back pain, numbness, or tingling.",
  },
  {
    id: "unconscious",
    icon: "😶",
    title: "Unconscious Driver in Vehicle",
    subtitle: "Driver unresponsive, still in seat",
    urgency: "high",
    steps: [
      { text: "Switch off the vehicle ignition if reachable safely. Engage the handbrake." },
      { text: "Do not drag the person out unless fire or immediate danger — moving them risks spinal injury." },
      { text: "Call emergency services. Stay on the line and follow their instructions." },
      { text: "Check for breathing by observing chest movement and listening near the mouth." },
      { text: "If breathing, keep the head in a neutral position and monitor continuously." },
      { text: "If not breathing and you cannot safely perform CPR in the seat, and there is no spinal concern, recline the seat fully and begin CPR on the reclined seat." },
      { text: "If there is smoke or fire: exit the vehicle yourself, call for help, and only extract the person if fire is imminent and you can do so safely with another person." },
    ],
    warning: "Never leave an unconscious person alone. Stay with them and keep talking until paramedics arrive.",
  },
  {
    id: "fire",
    icon: "🔥",
    title: "Vehicle on Fire",
    subtitle: "Engine fire or cabin smoke",
    urgency: "critical",
    steps: [
      { text: "Stop the vehicle immediately and switch off the ignition." },
      { text: "Get everyone out quickly — move at least 100 metres away from the vehicle." },
      { text: "Do not go back into the vehicle for belongings." },
      { text: "Call emergency services immediately: fire brigade, ambulance, and police." },
      { text: "If fire is small and contained to the engine bay, use a fire extinguisher from a safe distance — direct at the base of the flame. Do not open the bonnet fully." },
      { text: "Warn other road users — use hazard lights from another vehicle or wave to slow traffic." },
      { text: "Do not attempt to push the vehicle or open the fuel cap." },
      { text: "If someone is trapped and fire is approaching, use a seat belt cutter and window breaker if available. Break a side window (not windscreen), not the burning side." },
    ],
    warning: "Vehicle fuel tanks can explode. The 100 metre rule is not an exaggeration. Prioritise distance.",
  },
];

const URGENCY_STYLE: Record<GuideCard["urgency"], string> = {
  critical: "border-red-300 bg-red-50",
  high: "border-orange-300 bg-orange-50",
  medium: "border-amber-300 bg-amber-50",
};

const URGENCY_BADGE: Record<GuideCard["urgency"], string> = {
  critical: "bg-red-600 text-white",
  high: "bg-orange-500 text-white",
  medium: "bg-amber-500 text-white",
};

export default function FirstAidPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border bg-muted/30">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground">
            Offline available · No network needed · Static content
          </p>
        </div>
        <h2 className="text-sm font-semibold mt-1">
          Emergency First Aid — Road Accident
        </h2>
      </div>

      <div className="px-4 pt-3 space-y-2">
        {FIRST_AID_GUIDES.map((guide) => {
          const isOpen = expanded === guide.id;
          return (
            <div
              key={guide.id}
              className={cn(
                "rounded-xl border-2 overflow-hidden transition-colors",
                isOpen
                  ? URGENCY_STYLE[guide.urgency]
                  : "border-border bg-card"
              )}
            >
              {/* Header Row */}
              <button
                onClick={() => setExpanded(isOpen ? null : guide.id)}
                className="w-full flex items-center gap-3 p-3.5 text-left"
              >
                <span className="text-2xl leading-none shrink-0">
                  {guide.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold">{guide.title}</p>
                    <span
                      className={cn(
                        "text-[9px] font-bold uppercase px-1.5 py-0.5 rounded",
                        URGENCY_BADGE[guide.urgency]
                      )}
                    >
                      {guide.urgency}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                    {guide.subtitle}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
              </button>

              {/* Steps */}
              {isOpen && (
                <div className="px-3.5 pb-3.5">
                  <ol className="space-y-2.5">
                    {guide.steps.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-foreground text-background flex items-center justify-center text-[10px] font-bold">
                          {i + 1}
                        </span>
                        <p className="text-sm leading-snug text-foreground">
                          {step.text}
                        </p>
                      </li>
                    ))}
                  </ol>

                  {guide.warning && (
                    <div className="mt-3.5 rounded-lg bg-amber-100 border border-amber-300 px-3 py-2.5">
                      <p className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-1">
                        Important
                      </p>
                      <p className="text-xs text-amber-900 leading-relaxed">
                        {guide.warning}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <p className="text-xs text-muted-foreground text-center pt-2 pb-1">
          These guides are for reference only and do not replace professional medical training.
        </p>
      </div>
    </div>
  );
}
