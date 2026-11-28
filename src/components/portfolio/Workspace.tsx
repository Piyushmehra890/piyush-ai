import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal, SectionHeader, SpotlightCard } from "./SpotlightCard";

const CMD = "gcc main.c -o portfolio && ./portfolio";

type Tok = [string, string];
const K = "text-brand-3", S = "text-ok", C = "text-slate", F = "text-lcd-text", P = "text-primary-foreground/90";
const code: Tok[][] = [
  [["#include", K], [" <stdio.h>", S]],
  [],
  [["// Hello from Piyush Mehra", C]],
  [["int", K], [" main", F], ["() {", P]],
  [["    char", K], ["* name   = ", P], ['"Piyush Mehra"', S], [";", P]],
  [["    char", K], ["* degree = ", P], ['"B.Tech CSE (AI & ML)"', S], [";", P]],
  [["    char", K], ["* campus = ", P], ['"SOIT, RGPV Bhopal"', S], [";", P]],
  [["    char", K], ["* focus  = ", P], ['"C + Hardware"', S], [";", P]],
  [],
  [["    printf", F], ["(", P], ['"%s | %s\\n"', S], [", name, degree);", P]],
  [["    printf", F], ["(", P], ['"%s · %s\\n"', S], [", campus, focus);", P]],
  [["    return", K], [" 0;", P]],
  [["}", P]],
];

function Typewriter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setN((v) => (v >= CMD.length ? (window.clearInterval(id), v) : v + 1)), 45);
    return () => window.clearInterval(id);
  }, [inView]);
  const done = n >= CMD.length;
  return (
    <div ref={ref} className="border-t border-background/10 bg-ink px-5 py-4 font-mono text-[13px]">
      <p className="mb-2 text-[11px] uppercase tracking-widest text-slate">Terminal</p>
      <p className="text-primary-foreground"><span className="text-ok">piyush@soit</span><span className="text-slate">:~$ </span>{CMD.slice(0, n)}{!done && <span className="animate-blink">▍</span>}</p>
      {done && (
        <>
          <p className="mt-1 text-primary-foreground/80">Piyush Mehra | B.Tech CSE (AI &amp; ML)</p>
          <p className="text-primary-foreground/80">SOIT, RGPV Bhopal · C + Hardware</p>
          <p className="mt-1 text-brand-3">Ready to build.<span className="animate-blink">▍</span></p>
        </>
      )}
    </div>
  );
}

export function Workspace() {
  return (
    <section id="workspace" className="scroll-mt-20 bg-surface px-5 py-24 sm:px-8">
      <SectionHeader title="Code & Workspace" subtitle="Writing clean C fundamentals in VS Code with GCC" />
      <Reveal className="mx-auto max-w-[960px]">
        <SpotlightCard>
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-line px-4 py-3">
            <div className="flex gap-1.5"><span className="h-3 w-3 rounded-full bg-alarm" /><span className="h-3 w-3 rounded-full bg-chart-4" /><span className="h-3 w-3 rounded-full bg-ok" /></div>
            <div className="mx-auto truncate rounded-full bg-surface px-4 py-1 font-mono text-xs text-slate">piyushmehra.dev/workspace</div>
            <div className="hidden items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-ok" />B.Tech AI &amp; ML · Year 1</div>
          </div>
          <div className="grid md:grid-cols-[28%_72%]">
            <aside className="space-y-6 border-b border-line p-5 md:border-b-0 md:border-r">
              <div>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-lg font-extrabold text-primary-foreground">PM</div>
                <p className="mt-3 font-extrabold text-ink">Piyush Mehra</p>
                <p className="text-sm text-slate">SOIT, RGPV Bhopal</p>
              </div>
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {["C", "VS Code", "GCC", "Arduino"].map((s) => (
                    <span key={s} className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-ink transition-all hover:border-indigo/60 hover:text-indigo hover:shadow-glow">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate">Learning Roadmap</p>
                <ul className="space-y-1.5 text-sm">
                  {[["C Programming", "Active"], ["C++", "Next"], ["Python", "Next"]].map(([n, s]) => (
                    <li key={n} className="flex items-center justify-between rounded-lg px-2.5 py-1.5 transition-colors hover:bg-indigo/5">
                      <span className={s === "Active" ? "font-bold text-indigo" : "text-ink"}>{n}</span>
                      <span className={s === "Active" ? "rounded-full bg-indigo px-2 py-0.5 text-[10px] font-bold text-primary-foreground" : "text-[10px] font-semibold text-slate"}>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            <div className="min-w-0 overflow-hidden md:rounded-br-2xl">
              <div className="flex border-b border-background/10 bg-ink/95 font-mono text-xs"><span className="border-b-2 border-brand-3 px-4 py-2 text-primary-foreground">main.c</span></div>
              <pre className="overflow-x-auto bg-ink/95 px-5 py-4 font-mono text-[13px] leading-6">
                {code.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="mr-4 w-5 shrink-0 select-none text-right text-slate/60">{i + 1}</span>
                    <span>{line.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}</span>
                  </div>
                ))}
              </pre>
              <Typewriter />
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
