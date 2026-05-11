import { useState } from "react";
import { Link } from "wouter";
import { useLocation } from "@/context/LocationContext";
import { encodePlusCode } from "@/lib/plusCode";
import {
  AlertTriangle,
  MapPin,
  RefreshCw,
  Siren,
  Shield,
  Clock,
  Copy,
  Share2,
  Check,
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
  const [sosCopied, setSosCopied] = useState(false);
  const [plusCodeCopied, setPlusCodeCopied] = useState(false);

  const plusCode =
    location.lat && location.lng
      ? encodePlusCode(location.lat, location.lng)
      : null;

  const mapsUrl =
    location.lat && location.lng
      ? `https://maps.google.com/?q=${location.lat.toFixed(6)},${location.lng?.toFixed(6)}`
      : null;

  const shareMessage =
    location.lat && location.lng
      ? `🚨 EMERGENCY — Road Accident\n\nLocation: ${plusCode}\nCoordinates: ${location.lat.toFixed(6)}, ${location.lng?.toFixed(6)}\nGoogle Maps: ${mapsUrl}\n\nPlease send help immediately.`
      : null;

  const handleSOS = async () => {
    if (!shareMessage) return;
    try {
      await navigator.clipboard.writeText(shareMessage);
    } catch {
      /* ignore */
    }
    setSosCopied(true);
    setTimeout(() => setSosCopied(false), 3000);
  };

  const handleCopyPlusCode = async () => {
    if (!plusCode) return;
    try {
      await navigator.clipboard.writeText(plusCode);
      setPlusCodeCopied(true);
      setTimeout(() => setPlusCodeCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handleShare = () => {
    if (!shareMessage) return;

    // Try Web Share API first
    if (navigator.share) {
      navigator
        .share({
          title: "ROADSoS Emergency Location",
          text: shareMessage,
        })
        .catch(() => {
          // fallback: WhatsApp
          openWhatsApp(shareMessage);
        });
    } else {
      // Fallback: WhatsApp deep link → SMS
      openWhatsApp(shareMessage);
    }
  };

  const openWhatsApp = (text: string) => {
    const encoded = encodeURIComponent(text);
    // Try WhatsApp first, fall back to SMS
    const wa = `https://wa.me/?text=${encoded}`;
    window.open(wa, "_blank");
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
            <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
            <span>Acquiring your location...</span>
          </>
        ) : location.lat ? (
          <>
            <MapPin className="w-3.5 h-3.5 text-green-600 shrink-0" />
            <span className="font-medium">Location acquired</span>
            <span className="text-green-600/70 text-xs">
              ±{Math.round(location.accuracy ?? 0)}m
            </span>
          </>
        ) : (
          <>
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span className="font-medium flex-1">Location unavailable</span>
            <button
              onClick={location.retry}
              className="text-xs underline underline-offset-2 font-semibold"
            >
              Retry
            </button>
          </>
        )}
      </div>

      <div className="px-4 pt-4 space-y-2">
        {/* SOS Button */}
        <button
          onClick={handleSOS}
          disabled={!location.lat}
          className={cn(
            "w-full rounded-xl py-5 flex flex-col items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] border-2 disabled:opacity-50 disabled:cursor-not-allowed",
            sosCopied
              ? "bg-green-600 border-green-700 text-white"
              : "bg-primary border-red-800 text-white hover:bg-red-700"
          )}
          style={{ boxShadow: "0 4px 24px rgba(192,57,43,0.40)" }}
        >
          {sosCopied ? (
            <>
              <Check className="w-10 h-10" />
              <span className="text-xl font-bold tracking-wide">
                Copied to Clipboard!
              </span>
              <span className="text-sm opacity-80">
                Paste in any message or call app
              </span>
            </>
          ) : (
            <>
              <Siren className="w-10 h-10" />
              <span className="text-xl font-bold tracking-widest">
                EMERGENCY SOS
              </span>
              <span className="text-sm opacity-80">
                Copy full location to clipboard
              </span>
            </>
          )}
        </button>

        {/* Plus Code + Share Row */}
        {location.lat && plusCode ? (
          <div className="rounded-xl border-2 border-primary/25 bg-primary/5 overflow-hidden">
            {/* Plus Code Row */}
            <div className="flex items-center gap-3 px-3.5 py-3 border-b border-primary/15">
              <div>
                <p className="text-[10px] font-semibold text-primary/70 uppercase tracking-wider">
                  Plus Code
                </p>
                <p className="text-lg font-bold font-mono tracking-wider text-foreground leading-none mt-0.5">
                  {plusCode}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Paste into Google Maps — works offline
                </p>
              </div>
              <button
                onClick={handleCopyPlusCode}
                className={cn(
                  "ml-auto shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all active:scale-95",
                  plusCodeCopied
                    ? "bg-green-600 text-white"
                    : "bg-foreground text-background hover:opacity-90"
                )}
              >
                {plusCodeCopied ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {plusCodeCopied ? "Copied" : "Copy"}
              </button>
            </div>

            {/* Share Button Row */}
            <button
              onClick={handleShare}
              className="w-full flex items-center justify-center gap-2 px-3.5 py-3 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors active:scale-[0.99]"
            >
              <Share2 className="w-4 h-4" />
              Share Location via WhatsApp / SMS
            </button>
          </div>
        ) : location.lat ? null : (
          <div className="rounded-xl border border-dashed border-border p-3 text-center">
            <p className="text-xs text-muted-foreground">
              Enable location to see your Plus Code and share options
            </p>
          </div>
        )}

        {/* GPS Coords */}
        {location.lat && (
          <div className="rounded-lg bg-muted px-3 py-2 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground font-mono">
              {location.lat.toFixed(6)}, {location.lng?.toFixed(6)}
            </span>
            <Link href="/map" className="ml-auto text-xs font-medium text-primary">
              View Map →
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions Grid */}
      <div className="px-4 pt-5">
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

      {/* Accident Steps */}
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
            body: "Use the Contacts tab for your country's emergency numbers. Share your Plus Code above — dispatchers can locate you instantly.",
          },
          {
            step: "03",
            title: "Find Nearest Services",
            body: "Use the Nearby tab to find hospitals, ambulances, and police stations closest to you — even with poor signal.",
          },
          {
            step: "04",
            title: "Administer First Aid",
            body: "Use the First Aid tab for step-by-step CPR, bleeding control, and spinal injury guides. Available offline.",
          },
        ].map(({ step, title, body }) => (
          <div
            key={step}
            className="rounded-xl border border-border bg-card p-3.5 flex gap-3"
          >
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

      <div className="px-4 pt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>Golden hour: First 60 minutes are critical. Act fast.</span>
      </div>
    </div>
  );
}
