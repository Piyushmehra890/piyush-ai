import { useState } from "react";
import { CheckCircle2, Maximize2 } from "lucide-react";
import detector from "@/assets/detector.jpg.asset.json";
import { Lightbox } from "./Lightbox";
import { FireSimulator } from "./FireSimulator";
import { WaveCarousel } from "./WaveCarousel";
import { Reveal, SectionHeader, SpotlightCard, Tag } from "./SpotlightCard";

const parts = ["Arduino Uno", "MQ-2 Smoke Sensor", "Flame Sensor", "I2C 16x2 LCD", "Mini Breadboard", "Buzzer"];

export function Projects() {
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <section id="projects" className="scroll-mt-20 bg-background px-5 py-24 sm:px-8">
      <SectionHeader title="Featured Projects" subtitle="Hands-on engineering builds featuring real project photos, video footage, and interactive simulation." />
      <div className="mx-auto max-w-[1040px] space-y-10">
        <Reveal>
          <SpotlightCard>
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr]">
              <div className="min-w-0">
                <button type="button" onClick={() => setZoom(detector.url)} className="group/zoom relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl" aria-label="Zoom detector photo">
                  <img src={detector.url} alt="Piyush Mehra's Fire and Smoke Detector circuit board" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover/zoom:scale-[1.03]" />
                  <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/60 px-2.5 py-1 text-xs font-semibold text-primary-foreground"><Maximize2 className="h-3 w-3" /> Zoom</span>
                </button>
                <p className="mt-6 font-mono text-xs font-bold text-indigo">PROJECT 01</p>
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">Arduino Fire &amp; Smoke Detection System</h3>
                <p className="mt-3 leading-relaxed text-slate">An automated real-time safety prototype wired on a mini breadboard that detects hazardous smoke and open flames, immediately updating an I2C 16x2 LCD screen and triggering an audible buzzer alert.</p>
                <div className="mt-5 flex flex-wrap gap-2">{parts.map((p) => <Tag key={p}>{p}</Tag>)}</div>
              </div>
              <FireSimulator />
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal>
          <SpotlightCard>
            <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
              <div className="min-w-0">
                <span className="inline-flex rounded-full bg-indigo/10 px-3 py-1 text-xs font-bold text-indigo transition-transform group-hover:scale-105">Applied Physics · Lab Build</span>
                <p className="mt-4 font-mono text-xs font-bold text-indigo">PROJECT 02</p>
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">Standing Wave Demonstration</h3>
                <p className="mt-3 leading-relaxed text-slate">A practical wave-mechanics demonstration illustrating wave superposition, resonance, stationary nodes, and vibrating antinodes through a physical motorized setup.</p>
                <ul className="mt-5 space-y-3">
                  {["Visualizes wave resonance and harmonic modes in real time", "Demonstrates fixed zero-displacement nodes and peak antinode oscillation", "Documented with real team lab photography and working demonstration footage"].map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo" />{b}</li>
                  ))}
                </ul>
              </div>
              <WaveCarousel onZoom={setZoom} />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
      <Lightbox src={zoom} alt="Project photo" onClose={() => setZoom(null)} />
    </section>
  );
}
