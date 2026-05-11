const CODE_ALPHABET = "23456789CFGHJMPQRVWX";
const ENCODING_BASE = 20;
const SEPARATOR_POSITION = 8;
const SEPARATOR = "+";

const STEP_DEGREES = [20, 1, 0.05, 0.0025, 0.000125];

export function encodePlusCode(latitude: number, longitude: number): string {
  const lat = Math.min(90 - 1e-10, Math.max(-90, latitude)) + 90;
  const lon = ((longitude + 180) % 360 + 360) % 360;

  let code = "";
  for (let i = 0; i < 5; i++) {
    const step = STEP_DEGREES[i];
    const latChar = Math.floor(lat / step) % ENCODING_BASE;
    const lonChar = Math.floor(lon / step) % ENCODING_BASE;
    code += CODE_ALPHABET[latChar] + CODE_ALPHABET[lonChar];
    if (code.length === SEPARATOR_POSITION) code += SEPARATOR;
  }

  return code;
}

export function formatPlusCodeForDisplay(plusCode: string): string {
  return plusCode;
}
