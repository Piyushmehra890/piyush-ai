import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#workspace", label: "Workspace" },
  { href: "#highlights", label: "Highlights" },
  { href: "#about", label: "About" },
];

export function Header() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // On mobile the hero wave sits below the nav, so the solid style always applies there.
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand-gradient" />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "bg-background/90 shadow-sm backdrop-blur-md" : "max-lg:bg-background/90 max-lg:backdrop-blur-md",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-gradient font-mono text-sm font-bold text-primary-foreground">
              &gt;_
            </span>
            <span className="truncate text-lg font-extrabold tracking-tight text-ink">Piyush Mehra</span>
          </a>
          <div className="flex items-center gap-1 sm:gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "hidden rounded-full px-3 py-2 text-sm font-semibold transition-colors md:inline-block",
                  scrolled ? "text-ink hover:text-indigo" : "text-ink hover:text-indigo lg:text-primary-foreground lg:hover:text-primary-foreground/80",
                )}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className={cn(
                "ml-2 shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-all hover:-translate-y-0.5",
                scrolled
                  ? "bg-brand-gradient text-primary-foreground shadow-glow"
                  : "bg-brand-gradient text-primary-foreground lg:bg-background lg:bg-none lg:text-ink lg:shadow-card",
              )}
            >
              Contact Me ↗
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
