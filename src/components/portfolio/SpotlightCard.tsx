import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line bg-card shadow-card transition-all duration-300 ease-out hover:-translate-y-2 hover:border-indigo/60 hover:shadow-glow motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--brand-3) 16%, transparent), transparent 65%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionDiv>
  );
}

import { motion } from "framer-motion";
const MotionDiv = motion.div;

export function SectionHeader({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      {kicker && <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-1">{kicker}</p>}
      <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      <p className="mt-3 text-slate">{subtitle}</p>
    </Reveal>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo/60 hover:text-indigo hover:shadow-glow">
      {children}
    </span>
  );
}
