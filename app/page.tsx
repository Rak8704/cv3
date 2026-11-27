import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Contact />

      <footer className="border-t border-border/60 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Rakibul Islam. All rights reserved.
          </p>

          <p className="text-sm text-muted-foreground">
            Designed & built with care.
          </p>
        </div>
      </footer>
    </main>
  );
}