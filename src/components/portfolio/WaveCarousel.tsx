import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import teamPhoto from "@/assets/standing-wave-team.jpg.asset.json";
import demoVideo from "@/assets/standing-wave-demo.mp4.asset.json";

const COLS = 8;
const ROWS = 5;
type Phase = "idle" | "out" | "in";

export function WaveCarousel({ onZoom }: { onZoom: (src: string) => void }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");
  const videoRef = useRef<HTMLVideoElement>(null);
  const busy = useRef(false);
  const delays = useMemo(() => Array.from({ length: COLS * ROWS }, (_, i) => ((i % COLS) + Math.floor(i / COLS)) * 0.025 + Math.random() * 0.08), []);

  const go = (next: number) => {
    const target = (next + 2) % 2;
    if (target === index || busy.current) return;
    busy.current = true;
    videoRef.current?.pause();
    setPhase("out");
    window.setTimeout(() => {
      setIndex(target);
      setPhase("in");
      window.setTimeout(() => {
        setPhase("idle");
        busy.current = false;
      }, 650);
    }, 480);
  };

  const blur = phase === "out" ? "blur(14px)" : "blur(0px)";

  return (
    <motion.div
      className="relative aspect-video w-full overflow-hidden rounded-xl bg-ink"
      onViewportEnter={() => phase === "in" && window.setTimeout(() => setPhase("idle"), 700)}
    >
      <motion.div
        key={index}
        className="absolute inset-0"
        initial={{ filter: "blur(10px)", scale: 1.03 }}
        animate={{ filter: blur, scale: 1 }}
        transition={{ duration: phase === "out" ? 0.45 : 0.65, ease: "easeOut" }}
      >
        {index === 0 ? (
          <button type="button" className="group/zoom block h-full w-full cursor-zoom-in" onClick={() => onZoom(teamPhoto.url)} aria-label="Zoom team photo">
            <img src={teamPhoto.url} alt="Piyush Mehra's team with the Standing Wave Demonstration model" className="h-full w-full object-contain" />
            <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-ink/60 px-2.5 py-1 text-xs font-semibold text-primary-foreground opacity-0 transition-opacity group-hover/zoom:opacity-100">
              <Maximize2 className="h-3 w-3" /> Zoom
            </span>
          </button>
        ) : (
          <video ref={videoRef} src={demoVideo.url} poster={teamPhoto.url} controls playsInline preload="metadata" className="h-full w-full object-contain" />
        )}
      </motion.div>

      {/* Mosaic dissolve */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS},1fr)`, gridTemplateRows: `repeat(${ROWS},1fr)` }}>
        {delays.map((d, i) => (
          <motion.div
            key={i}
            className="border border-background/10 bg-brand-2/70 backdrop-blur-sm"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: phase === "out" ? 0.85 : 0, scale: phase === "out" ? 1 : 0.92 }}
            transition={{ duration: 0.3, delay: d }}
          />
        ))}
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/60 px-3 py-1 font-mono text-xs font-bold tracking-wider text-primary-foreground backdrop-blur">
        {index === 0 ? "01 / PHOTO" : "02 / VIDEO"}
      </span>

      <div className="absolute right-3 top-3 flex flex-col gap-2">
        {[0, 1].map((i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => go(i)}
            className={cn("h-2.5 w-2.5 rounded-full border border-primary-foreground transition-all", i === index ? "scale-125 bg-primary-foreground" : "bg-transparent")}
          />
        ))}
      </div>

      <button aria-label="Previous slide" onClick={() => go(index - 1)} className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-ink shadow-card transition hover:scale-110">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button aria-label="Next slide" onClick={() => go(index + 1)} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-ink shadow-card transition hover:scale-110">
        <ChevronRight className="h-5 w-5" />
      </button>
    </motion.div>
  );
}
