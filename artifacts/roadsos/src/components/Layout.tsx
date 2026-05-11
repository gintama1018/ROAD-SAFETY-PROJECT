import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Map, List, Phone, Shield, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { path: "/", label: "SOS", icon: Shield },
  { path: "/map", label: "Map", icon: Map },
  { path: "/nearby", label: "Nearby", icon: List },
  { path: "/contacts", label: "Contacts", icon: Phone },
  { path: "/firstaid", label: "First Aid", icon: HeartPulse },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-background max-w-md mx-auto relative">
      <header className="sticky top-0 z-50 bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wide leading-none">ROADSoS</h1>
            <p className="text-xs text-sidebar-foreground/60 leading-none mt-0.5">Emergency Response Tool</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-sidebar-foreground/70">Live</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto">
        {children}
      </main>

      <nav className="sticky bottom-0 z-50 bg-sidebar border-t border-sidebar-border">
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
            const isActive = location === path;
            return (
              <Link key={path} href={path}>
                <button
                  className={cn(
                    "relative w-full flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-sidebar-foreground/50 hover:text-sidebar-foreground/80"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
                  <span>{label}</span>
                  {isActive && (
                    <span className="absolute top-0 left-2 right-2 h-0.5 rounded-b bg-primary" />
                  )}
                </button>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
