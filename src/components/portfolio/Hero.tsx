import { motion } from "framer-motion";
import portrait from "@/assets/piyush-mehra-portrait.png.asset.json";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background pt-16">
      {/* Organic wave flush top-right */}
      <svg
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[46vh] w-full lg:h-full lg:w-[58%]"
        viewBox="0 0 800 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="heroWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--brand-1)" />
            <stop offset="50%" stopColor="var(--brand-2)" />
            <stop offset="100%" stopColor="var(--brand-3)" />
          </linearGradient>
        </defs>
        <path d="M180 0 C 60 160, 260 300, 140 470 C 40 620, 220 780, 420 900 L 800 900 L 800 0 Z" fill="url(#heroWave)" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute right-[12%] top-[18%] h-72 w-72 rounded-full bg-brand-3 blur-3xl animate-breathe max-lg:hidden" />

      <div className="relative mx-auto grid max-w-7xl items-end gap-6 px-5 sm:px-8 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[1.05fr_1fr]">
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          animate="show"
          className="order-2 self-center pb-16 lg:order-1 lg:pb-24"
        >
          <motion.p variants={item} className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-brand-1 sm:text-sm">
            B.Tech CSE (AI &amp; ML) Student
          </motion.p>
          <motion.h1 variants={item} className="text-[40px] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-[52px] xl:text-[64px]">
            Hello, my name
            <br />
            is <span className="text-brand-gradient">Piyush Mehra</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-[500px] text-lg leading-relaxed text-slate">
            B.Tech CSE (AI &amp; ML) Student at SOIT, RGPV Bhopal — building strong foundations in C programming and hands-on engineering prototypes.
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-bold text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-1">
              Explore Projects <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-background px-7 py-3.5 font-bold text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              Get in Touch <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto w-full max-w-[420px] pt-6 lg:order-2 lg:max-w-[560px] lg:pt-10"
        >
          <img
            src={portrait.url}
            alt="Piyush Mehra in a charcoal suit and navy tie"
            width={1159}
            height={1356}
            fetchPriority="high"
            className="relative h-auto w-full drop-shadow-[0_30px_40px_rgba(17,24,39,0.25)]"
            style={{ maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)" }}
          />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
