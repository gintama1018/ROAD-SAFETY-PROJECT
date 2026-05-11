export interface EmergencyContact {
  label: string;
  number: string;
  type: "police" | "ambulance" | "fire" | "emergency" | "highway" | "other";
}

export interface CountryContacts {
  country: string;
  code: string;
  flag: string;
  contacts: EmergencyContact[];
}

export const EMERGENCY_CONTACTS: CountryContacts[] = [
  {
    country: "Nigeria",
    code: "NG",
    flag: "🇳🇬",
    contacts: [
      { label: "Police Emergency", number: "112", type: "police" },
      { label: "Police (Lagos)", number: "767", type: "police" },
      { label: "Ambulance / LASAMBUS", number: "767", type: "ambulance" },
      { label: "Fire Service", number: "767", type: "fire" },
      { label: "FRSC Road Safety", number: "122", type: "highway" },
      { label: "National Emergency", number: "112", type: "emergency" },
    ],
  },
  {
    country: "United States",
    code: "US",
    flag: "🇺🇸",
    contacts: [
      { label: "Emergency (All)", number: "911", type: "emergency" },
      { label: "Police Non-Emergency", number: "311", type: "police" },
      { label: "Highway Patrol", number: "*47", type: "highway" },
    ],
  },
  {
    country: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    contacts: [
      { label: "Emergency (All)", number: "999", type: "emergency" },
      { label: "Police Non-Emergency", number: "101", type: "police" },
      { label: "Highways England", number: "0300 123 5000", type: "highway" },
    ],
  },
  {
    country: "India",
    code: "IN",
    flag: "🇮🇳",
    contacts: [
      { label: "National Emergency", number: "112", type: "emergency" },
      { label: "Police", number: "100", type: "police" },
      { label: "Ambulance", number: "108", type: "ambulance" },
      { label: "Fire", number: "101", type: "fire" },
      { label: "Highway Emergency", number: "1033", type: "highway" },
    ],
  },
  {
    country: "South Africa",
    code: "ZA",
    flag: "🇿🇦",
    contacts: [
      { label: "Emergency (All)", number: "10111", type: "emergency" },
      { label: "Ambulance", number: "10177", type: "ambulance" },
      { label: "Fire", number: "10177", type: "fire" },
      { label: "Traffic (Joburg)", number: "011 375 5911", type: "highway" },
    ],
  },
  {
    country: "Kenya",
    code: "KE",
    flag: "🇰🇪",
    contacts: [
      { label: "Police Emergency", number: "999", type: "police" },
      { label: "Ambulance", number: "999", type: "ambulance" },
      { label: "NTSA Road Safety", number: "0800 723 456", type: "highway" },
    ],
  },
  {
    country: "Ghana",
    code: "GH",
    flag: "🇬🇭",
    contacts: [
      { label: "Police Emergency", number: "191", type: "police" },
      { label: "Ambulance", number: "193", type: "ambulance" },
      { label: "Fire", number: "192", type: "fire" },
      { label: "National Emergency", number: "112", type: "emergency" },
    ],
  },
  {
    country: "Canada",
    code: "CA",
    flag: "🇨🇦",
    contacts: [
      { label: "Emergency (All)", number: "911", type: "emergency" },
    ],
  },
  {
    country: "Australia",
    code: "AU",
    flag: "🇦🇺",
    contacts: [
      { label: "Emergency (All)", number: "000", type: "emergency" },
      { label: "Police Non-Emergency", number: "131 444", type: "police" },
      { label: "NRMA Roadside", number: "13 11 22", type: "highway" },
    ],
  },
  {
    country: "Germany",
    code: "DE",
    flag: "🇩🇪",
    contacts: [
      { label: "Police", number: "110", type: "police" },
      { label: "Ambulance / Fire", number: "112", type: "emergency" },
      { label: "ADAC Breakdown", number: "222 222", type: "highway" },
    ],
  },
  {
    country: "France",
    code: "FR",
    flag: "🇫🇷",
    contacts: [
      { label: "Police", number: "17", type: "police" },
      { label: "SAMU Ambulance", number: "15", type: "ambulance" },
      { label: "Fire / Rescue", number: "18", type: "fire" },
      { label: "European Emergency", number: "112", type: "emergency" },
    ],
  },
  {
    country: "UAE",
    code: "AE",
    flag: "🇦🇪",
    contacts: [
      { label: "Police", number: "999", type: "police" },
      { label: "Ambulance", number: "998", type: "ambulance" },
      { label: "Fire", number: "997", type: "fire" },
    ],
  },
];

export const CONTACT_TYPE_CONFIG: Record<
  EmergencyContact["type"],
  { label: string; color: string; bg: string }
> = {
  police: { label: "Police", color: "text-slate-700", bg: "bg-slate-100" },
  ambulance: { label: "Ambulance", color: "text-red-700", bg: "bg-red-50" },
  fire: { label: "Fire", color: "text-orange-700", bg: "bg-orange-50" },
  emergency: { label: "Emergency", color: "text-red-800", bg: "bg-red-100" },
  highway: { label: "Highway / Traffic", color: "text-amber-700", bg: "bg-amber-50" },
  other: { label: "Other", color: "text-stone-600", bg: "bg-stone-100" },
};
