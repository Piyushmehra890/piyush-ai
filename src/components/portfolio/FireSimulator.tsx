import { useMemo, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { evaluateDetector, PPM_THRESHOLD } from "./detector";

export function FireSimulator() {
  const [smoke, setSmoke] = useState(false);
  const [flame, setFlame] = useState(false);
  const [ppm, setPpm] = useState(220);
  const s = useMemo(() => evaluateDetector({ smoke, flame, ppm }), [smoke, flame, ppm]);

  return (
    <div className="flex h-full flex-col gap-5 rounded-xl bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate">Live Simulator</p>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate">
          LED
          <span className={cn("h-3.5 w-3.5 rounded-full", s.alarm ? "animate-pulse bg-alarm shadow-[0_0_14px_var(--alarm)]" : "bg-muted-foreground/30")} />
        </div>
      </div>

      <div className="rounded-lg bg-ink p-3">
        <div
          aria-live="polite"
          data-testid="lcd"
          className={cn(
            "rounded-md px-4 py-3 font-mono text-base leading-relaxed tracking-[0.12em] transition-colors sm:text-lg",
            s.alarm ? "bg-alarm/85 text-primary-foreground" : "bg-lcd text-lcd-text",
          )}
          style={{ textShadow: "0 0 6px currentColor" }}
        >
          <div className="whitespace-pre">{s.line1}</div>
          <div className="whitespace-pre">{s.line2}</div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="flex items-center justify-between gap-3 text-sm font-semibold text-ink">
          Simulate Smoke (MQ-2)
          <Switch checked={smoke} onCheckedChange={setSmoke} aria-label="Simulate Smoke (MQ-2)" />
        </label>
        <label className="flex items-center justify-between gap-3 text-sm font-semibold text-ink">
          Simulate Flame Sensor
          <Switch checked={flame} onCheckedChange={setFlame} aria-label="Simulate Flame Sensor" />
        </label>
        <div>
          <div className="mb-2 flex justify-between text-sm font-semibold text-ink">
            <span>Gas Level (PPM)</span>
            <span className={cn("font-mono", ppm > PPM_THRESHOLD ? "text-alarm" : "text-indigo")}>{ppm}</span>
          </div>
          <Slider min={100} max={900} step={10} value={[ppm]} onValueChange={(v) => setPpm(v[0] ?? 100)} aria-label="Gas Level (PPM)" />
          <p className="mt-1.5 text-xs text-slate">Alert threshold: {PPM_THRESHOLD} ppm</p>
        </div>
      </div>

      <div className="mt-auto">
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs font-bold",
            s.alarm ? "animate-pulse bg-alarm text-primary-foreground" : "bg-ok/15 text-ink",
          )}
        >
          BUZZER: {s.alarm ? "ON" : "OFF"}
        </span>
      </div>
    </div>
  );
}
