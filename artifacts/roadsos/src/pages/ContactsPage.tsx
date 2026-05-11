import { useState } from "react";
import {
  EMERGENCY_CONTACTS,
  CONTACT_TYPE_CONFIG,
} from "@/lib/emergencyContacts";
import { Phone, Search, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContactsPage() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>("NG");

  const filtered = EMERGENCY_CONTACTS.filter(
    (c) =>
      c.country.toLowerCase().includes(query.toLowerCase()) ||
      c.code.toLowerCase().includes(query.toLowerCase())
  );

  const call = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="pb-4">
      {/* Search */}
      <div className="px-4 py-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search country..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-8 pr-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Country List */}
      <div className="px-4 pt-3 space-y-1.5">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-3">
          Emergency Numbers by Country
        </p>

        {filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No countries found
          </p>
        ) : (
          filtered.map((country) => {
            const isExpanded = expanded === country.code;
            return (
              <div
                key={country.code}
                className="rounded-xl border border-border bg-card overflow-hidden"
              >
                {/* Country Header */}
                <button
                  onClick={() =>
                    setExpanded(isExpanded ? null : country.code)
                  }
                  className="w-full flex items-center gap-3 p-3.5 hover:bg-muted/50 transition-colors"
                >
                  <span className="text-2xl leading-none">{country.flag}</span>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold">{country.country}</p>
                    <p className="text-xs text-muted-foreground">
                      {country.contacts.length} emergency number
                      {country.contacts.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>

                {/* Contacts List */}
                {isExpanded && (
                  <div className="border-t border-border divide-y divide-border">
                    {country.contacts.map((contact, i) => {
                      const typeConfig = CONTACT_TYPE_CONFIG[contact.type];
                      return (
                        <div
                          key={i}
                          className="flex items-center gap-3 px-3.5 py-2.5"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground">
                              {contact.label}
                            </p>
                            <span
                              className={cn(
                                "inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5",
                                typeConfig.bg,
                                typeConfig.color
                              )}
                            >
                              {typeConfig.label}
                            </span>
                          </div>
                          <button
                            onClick={() => call(contact.number)}
                            className="flex items-center gap-1.5 bg-primary text-white rounded-lg px-3 py-1.5 text-sm font-bold hover:bg-primary/90 transition-colors active:scale-95"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            {contact.number}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Universal Numbers */}
        <div className="mt-4 rounded-xl border-2 border-primary/30 bg-primary/5 p-4">
          <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-3">
            Universal Emergency Numbers
          </p>
          <div className="space-y-2">
            {[
              { label: "European Emergency", number: "112" },
              { label: "International SOS", number: "112" },
              { label: "GSM Emergency", number: "112" },
            ].map(({ label, number }) => (
              <div key={label} className="flex items-center justify-between">
                <p className="text-sm text-foreground">{label}</p>
                <button
                  onClick={() => call(number)}
                  className="flex items-center gap-1.5 bg-primary text-white rounded-lg px-3 py-1.5 text-sm font-bold hover:bg-primary/90 active:scale-95 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {number}
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
            112 is accessible from most mobile networks globally, even without
            signal or a SIM card.
          </p>
        </div>
      </div>
    </div>
  );
}
