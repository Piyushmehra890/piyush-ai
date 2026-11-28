import { Atom, BrainCircuit, Code2, Cpu, Github, GraduationCap, Instagram, Linkedin, Mail, MapPin, Quote } from "lucide-react";
import { socialLinks } from "@/config/socialLinks";
import { Reveal, SectionHeader, SpotlightCard } from "./SpotlightCard";

const pillars = [
  { n: "01", t: "Programming Foundations", i: Code2, d: "Writing, compiling, and debugging C programs with GCC in Visual Studio Code while building logical problem-solving habits toward C++ and Python." },
  { n: "02", t: "Hardware Prototyping", i: Cpu, d: "Turning circuit designs into working physical builds using Arduino microcontrollers, MQ-2 smoke sensors, IR flame detectors, I2C LCDs, and buzzers." },
  { n: "03", t: "Applied Physics & Demos", i: Atom, d: "Exploring core scientific principles through practical experimental setups like standing wave demonstrations, connecting classroom theory to real observation." },
  { n: "04", t: "AI & ML Roadmap", i: BrainCircuit, d: "Pursuing B.Tech in CSE (AI & ML) at SOIT, RGPV Bhopal while tracking modern PC hardware, tech gadgets, and self-paced software engineering." },
];

export function Highlights() {
  return (
    <section id="highlights" className="scroll-mt-20 bg-background px-5 py-24 sm:px-8">
      <SectionHeader kicker="My Engineering Journey" title="Ideas into working builds." subtitle="Four pillars shaping my first year in engineering." />
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, k) => (
          <Reveal key={p.n} delay={k * 0.1}>
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-indigo">{p.n}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo/10 text-indigo transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"><p.i className="h-5 w-5" /></span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{p.d}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function QuoteBlock() {
  return (
    <section className="bg-surface px-5 py-20 sm:px-8">
      <Reveal className="mx-auto max-w-[860px]">
        <SpotlightCard>
          <div className="p-8 text-center sm:p-12">
            <Quote className="mx-auto h-9 w-9 text-indigo transition-transform group-hover:scale-110" />
            <blockquote className="mt-5 text-[26px] font-extrabold leading-snug tracking-tight text-ink sm:text-[34px]">
              “Learning step by step—from my first lines of C code to working hardware prototypes, every build brings theory into the real world.”
            </blockquote>
            <p className="mt-6 text-slate"><strong className="text-ink">Piyush Mehra</strong> · B.Tech CSE (AI &amp; ML), SOIT RGPV Bhopal</p>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-background px-5 py-24 sm:px-8">
      <SectionHeader title="About & Education" subtitle="Where I come from and what I’m learning." />
      <div className="mx-auto grid max-w-[960px] gap-6 md:grid-cols-2">
        <Reveal>
          <SpotlightCard className="h-full">
            <div className="p-7">
              <h3 className="text-xl font-extrabold text-ink">About Me</h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-indigo"><MapPin className="h-4 w-4" /> Narsinghpur → Bhopal, Madhya Pradesh</p>
              <p className="mt-4 leading-relaxed text-slate">I’m originally from Narsinghpur, Madhya Pradesh, and currently pursuing engineering in Bhopal. I’m passionate about PC hardware, gadgets, and practical coding.</p>
              <p className="mt-3 leading-relaxed text-slate">Off-screen I stay active with cricket, carrom, kabaddi, and kho-kho.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Cricket", "Carrom", "Kabaddi", "Kho-Kho"].map((h) => <span key={h} className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink">{h}</span>)}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
        <div className="space-y-6">
          {[
            { t: "B.Tech in CSE (AI & ML)", s: "School of Information Technology (SOIT), RGPV Bhopal", y: "2026 – Present" },
            { t: "Senior Secondary (Class XII, CBSE - PCM)", s: "Roshan Dhoreliya World School, Dokarghat, Narsinghpur", y: "" },
          ].map((e, k) => (
            <Reveal key={e.t} delay={k * 0.1}>
              <SpotlightCard>
                <div className="flex gap-4 p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground transition-transform group-hover:scale-110"><GraduationCap className="h-5 w-5" /></span>
                  <div className="min-w-0">
                    {e.y && <p className="font-mono text-xs font-bold text-indigo">{e.y}</p>}
                    <h3 className="mt-0.5 font-extrabold text-ink">{e.t}</h3>
                    <p className="mt-1 text-sm text-slate">{e.s}</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const socials = [
  { label: "GitHub", href: socialLinks.github, Icon: Github },
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: Linkedin },
  { label: "Instagram", href: socialLinks.instagram, Icon: Instagram },
  { label: "Gmail", href: socialLinks.email, Icon: Mail },
];

export function Contact() {
  return (
    <>
      <section id="contact" className="scroll-mt-20 bg-background px-5 pb-16 pt-8 sm:px-8">
        <Reveal className="mx-auto max-w-[1040px]">
          <div className="animate-gradient-shift relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-16 text-center">
            <div aria-hidden className="animate-float-orb pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-background/15 blur-2xl" />
            <div aria-hidden className="animate-float-orb pointer-events-none absolute -bottom-16 right-0 h-72 w-72 rounded-full bg-brand-3/50 blur-3xl [animation-delay:-4s]" />
            <div className="relative">
              <h2 className="text-[34px] font-extrabold tracking-tight text-primary-foreground sm:text-[40px]">Let’s connect.</h2>
              <p className="mx-auto mt-3 max-w-lg text-primary-foreground/85">Open to learning collaborations, tech discussions, and student projects.</p>
              <a href={socialLinks.email} {...ext} className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 font-bold text-ink shadow-glow transition-all duration-300 hover:-translate-y-1">
                <Mail className="h-4 w-4" /> Email Me
              </a>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} {...ext} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 bg-background/10 px-5 py-2.5 text-sm font-semibold text-primary-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-background/20 hover:shadow-[0_0_24px_rgba(255,255,255,0.35)]">
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                ))}
              </div>
              <p className="mt-6 text-sm text-primary-foreground/80">{socialLinks.emailDisplay}</p>
            </div>
          </div>
        </Reveal>
      </section>
      <footer className="border-t border-line bg-background px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate">© 2026 Piyush Mehra · Bhopal, Madhya Pradesh</p>
          <div className="flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} {...ext} aria-label={label} className="grid h-9 w-9 place-items-center rounded-full border border-line text-slate transition-all hover:-translate-y-0.5 hover:border-indigo/60 hover:text-indigo"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
