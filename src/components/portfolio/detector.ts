export const PPM_THRESHOLD = 400;

export type DetectorInput = { smoke: boolean; flame: boolean; ppm: number };
export type DetectorState = { line1: string; line2: string; alarm: boolean };

const pad = (s: string) => s.slice(0, 16).padEnd(16, " ");

/** Flame takes priority over smoke; smoke triggers from the toggle or PPM above threshold. */
export function evaluateDetector({ smoke, flame, ppm }: DetectorInput): DetectorState {
  const ppmText = `PPM:${Math.round(ppm)}`;
  if (flame) return { line1: pad("FIRE DETECTED!"), line2: pad(`${ppmText} BUZ:ON`), alarm: true };
  if (smoke || ppm > PPM_THRESHOLD)
    return { line1: pad("ALERT! SMOKE"), line2: pad(`${ppmText} BUZ:ON`), alarm: true };
  return { line1: pad("SYSTEM: NORMAL"), line2: pad("AIR: CLEAN"), alarm: false };
}
