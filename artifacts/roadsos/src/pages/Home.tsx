import { useState } from "react";
import { Link } from "wouter";
import { useLocation } from "@/context/LocationContext";
import {
  AlertTriangle,
  MapPin,
  Phone,
  Navigation,
  RefreshCw,
  Siren,
  Shield,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  {
    icon: "🏥",
    label: "Hospital",
    sublabel: "Trauma / ER",
    href: "/nearby?type=hospital",
    bg: "bg-red-600",
    hoverBg: "hover:bg-red-700",
  },
  {
    icon: "🚔",
    label: "Police",
    sublabel: "Station",
    href: "/nearby?type=police",
    bg: "bg-slate-700",
    hoverBg: "hover:bg-slate-800",
  },
  {
    icon: "🚑",
    label: "Ambulance",
    sublabel: "EMS",
    href: "/nearby?type=ambulance",
    bg: "bg-orange-600",
    hoverBg: "hover:bg-orange-700",
  },
  {
    icon: "🚒",
    label: "Fire",
    sublabel: "Rescue",
    href: "/nearby?type=fire_station",
    bg: "bg-amber-600",
    hoverBg: "hover:bg-amber-700",
  },
  {
    icon: "🚗",
    label: "Towing",
    sublabel: "Recovery",
    href: "/nearby?type=towing",
    bg: "bg-stone-600",
    hoverBg: "hover:bg-stone-700",
  },
  {
    icon: "🔧",
    label: "Puncture",
    sublabel: "Tyre Shop",
    href: "/nearby?type=puncture",
    bg: "bg-neutral-600",
    hoverBg: "hover:bg-neutral-700",
  },
  {
    icon: "⛽",
    label: "Fuel",
    sublabel: "Station",
    href: "/nearby?type=fuel",
    bg: "bg-yellow-600",
    hoverBg: "hover:bg-yellow-700",
  },
  {
    icon: "💊",
    label: "Pharmacy",
    sublabel: "Drugs / Aid",
    href: "/nearby?type=pharmacy",
    bg: "bg-green-700",
    hoverBg: "hover:bg-green-800",
  },
];

export default function Home() {
  const location = useLocation();
  const [sosActivated, setSosActivated] = useState(false);

  const handleSOS = () => {
    setSosActivated(true);
    setTimeout(() => setSosActivated(false), 3000);
    if (location.lat && location.lng) {
      const coords = `${location.lat.toFixed(5)},${location.lng.toFixed(5)}`;
      navigator.clipboard
        .writeText(`EMERGENCY! Location: https://maps.google.com/?q=${coords}`)
        .catch(() => {});
    }
  };

  return (
    <div className="pb-4">
      {/* Location Status Banner */}
      <div
        className={cn(
          "px-4 py-2.5 flex items-center gap-2 text-sm",
          location.loading && "bg-muted text-muted-foreground",
          !location.loading && location.lat && "bg-green-50 text-green-800",
          !location.loading &&
            !location.lat &&
            "bg-red-50 text-red-800 border-b border-red-100"
        )}
      >
        {location.loading ? (
          <>
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Acquiring your location...</span>
          </>
        ) : location.lat ? (
          <>
            <MapPin className="w-3.5 h-3.5 text-green-600" />
            <span className="font-medium">Location acquired</span>
            <span className="text-green-600/70">
              ±{Math.round(location.accuracy ?? 0)}m accuracy
            </span>
          </>
        ) : (
          <>
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="font-medium flex-1">Location unavailable</span>
            <button
              onClick={location.retry}
              className="text-xs underline underline-offset-2"
            >
              Retry
            </button>
          </>
        )}
      </div>

      <div className="px-4 pt-5 pb-2">
        {/* SOS Button */}
        <button
          onClick={handleSOS}
          className={cn(
            "w-full rounded-xl py-5 flex flex-col items-center justify-center gap-2 transition-all duration-200 active:scale-95 border-2",
            sosActivated
              ? "bg-green-600 border-green-700 text-white"
              : "bg-primary border-red-700 text-white hover:bg-red-700"
          )}
          style={{ boxShadow: "0 4px 20px rgba(192,57,43,0.35)" }}
        >
          {sosActivated ? (
            <>
              <Shield className="w-10 h-10" />
              <span className="text-xl font-bold tracking-wide">
                Location Copied!
              </span>
              <span className="text-sm opacity-80">
                Share with emergency responders
              </span>
            </>
          ) : (
            <>
              <Siren className="w-10 h-10" />
              <span className="text-xl font-bold tracking-widest">
                EMERGENCY SOS
              </span>
              <span className="text-sm opacity-80">
                Tap to copy your location
              </span>
            </>
          )}
        </button>

        {/* Coordinates if available */}
        {location.lat && (
          <div className="mt-2 rounded-lg bg-muted px-3 py-2 flex items-center gap-2">
            <Navigation className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground font-mono">
              {location.lat.toFixed(6)}, {location.lng?.toFixed(6)}
            </span>
            <Link
              href="/map"
              className="ml-auto text-xs font-medium text-primary"
            >
              View Map →
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions Grid */}
      <div className="px-4 pt-3">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Find Nearest
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {QUICK_ACTIONS.map((action) => (
            <Link key={action.label} href={action.href}>
              <button
                className={cn(
                  "w-full flex flex-col items-center justify-center rounded-xl py-3 px-1 gap-1.5 text-white transition-all active:scale-95",
                  action.bg,
                  action.hoverBg
                )}
              >
                <span className="text-2xl leading-none">{action.icon}</span>
                <span className="text-[10px] font-semibold leading-none">
                  {action.label}
                </span>
                <span className="text-[9px] opacity-70 leading-none">
                  {action.sublabel}
                </span>
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Info Cards */}
      <div className="px-4 pt-5 space-y-2">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          What to do at an accident
        </h2>

        {[
          {
            step: "01",
            title: "Stay Calm & Secure the Scene",
            body: "Switch on hazard lights. Move to a safe distance if possible. Do not move injured persons unless in immediate danger.",
          },
          {
            step: "02",
            title: "Call for Help Immediately",
            body: "Use the Contacts tab for your country's emergency numbers. Provide your exact location.",
          },
          {
            step: "03",
            title: "Find Nearest Services",
            body: "Use the Nearby tab to find hospitals, ambulances, and police stations closest to you.",
          },
          {
            step: "04",
            title: "Document the Scene",
            body: "Photograph vehicle positions, road conditions, and injuries. Collect witness information.",
          },
        ].map(({ step, title, body }) => (
          <div key={step} className="rounded-xl border border-border bg-card p-3.5 flex gap-3">
            <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">{step}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                {body}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="px-4 pt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="w-3.5 h-3.5" />
        <span>Golden hour: First 60 minutes are critical. Act fast.</span>
      </div>
    </div>
  );
}
