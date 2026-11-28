import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Workspace } from "@/components/portfolio/Workspace";
import { About, Contact, Highlights, QuoteBlock } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Piyush Mehra — B.Tech CSE (AI & ML) Portfolio" },
      { name: "description", content: "Projects, workspace and journey of Piyush Mehra, B.Tech CSE (AI & ML) student at SOIT, RGPV Bhopal." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Workspace />
        <Highlights />
        <QuoteBlock />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
