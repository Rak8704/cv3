"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  ArrowUpRight,
  ArrowDown,
  Code2,
  Sparkles,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getPortfolioData } from "@/lib/portfolio-data";

export default function Hero() {
  const [data, setData] = useState({
    name: "Rakibul Islam",
    title: "Full Stack Developer",
    bio: "BSc in Computer Science & Engineering from Daffodil International University. Building web applications with modern technologies and clean code practices.",
    email: "rakibulis420@gmail.com",
    phone: "+881339710410",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  });

  useEffect(() => {
    const portfolioData = getPortfolioData();

    setData({
      name: portfolioData.personal.name,
      title: portfolioData.personal.title,
      bio: portfolioData.personal.bio,
      email: portfolioData.contact.email,
      phone: portfolioData.contact.phone,
      github: portfolioData.contact.github,
      linkedin: portfolioData.contact.linkedin,
    });
  }, []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />

        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid min-h-[calc(100vh-80px)] items-center gap-14 py-20 md:grid-cols-2 md:py-28 lg:gap-20">
          {/* LEFT SIDE */}
          <div className="relative z-10">
            {/* Availability */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 shadow-sm backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>

              <span className="text-sm font-medium text-muted-foreground">
                Available for opportunities
              </span>
            </div>

            {/* Intro */}
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl xl:text-[82px]">
              <span className="block">{data.name.split(" ")[0]}</span>

              <span className="mt-2 block bg-gradient-to-r from-primary via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                {data.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            {/* Role */}
            <div className="mt-7 flex items-center gap-3">
              <div className="h-1 w-12 rounded-full bg-primary" />

              <h2 className="text-xl font-semibold tracking-wide sm:text-2xl">
                {data.title}
              </h2>
            </div>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              {data.bio}
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-xl px-6 shadow-lg shadow-primary/15"
              >
                <a href="#projects">
                  View My Projects
                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl px-6"
              >
                <a href={`mailto:${data.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex items-center gap-3">
              <span className="mr-2 text-sm text-muted-foreground">
                Connect with me
              </span>

              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-lg"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}

              {data.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-lg"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}

              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-lg"
                >
                  <Mail className="h-5 w-5" />
                </a>
              )}

              {data.phone && (
                <a
                  href={`tel:${data.phone}`}
                  aria-label="Phone"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-lg"
                >
                  <Phone className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          {/* RIGHT SIDE - Developer Visual */}
          <div className="relative mx-auto hidden w-full max-w-lg md:block">
            {/* Glow */}
            <div className="absolute inset-10 rounded-full bg-primary/10 blur-[100px]" />

            {/* Main Card */}
            <div className="relative rounded-3xl border border-border/70 bg-card/80 p-4 shadow-2xl shadow-primary/5 backdrop-blur-xl">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-border px-3 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Code2 className="h-4 w-4" />
                  developer.tsx
                </div>

                <Sparkles className="h-4 w-4 text-primary" />
              </div>

              {/* Code */}
              <div className="overflow-hidden rounded-2xl bg-[#0b1120] p-6 sm:p-8">
                <div className="space-y-3 font-mono text-sm leading-7 sm:text-base">
                  <p className="text-slate-500">
                    {"// Building digital experiences"}
                  </p>

                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-300">developer</span>{" "}
                    <span className="text-white">=</span>{" "}
                    <span className="text-yellow-300">{"{"}</span>
                  </p>

                  <p className="pl-5">
                    <span className="text-slate-300">name:</span>{" "}
                    <span className="text-green-300">
                      "{data.name}"
                    </span>
                    <span className="text-white">,</span>
                  </p>

                  <p className="pl-5">
                    <span className="text-slate-300">role:</span>{" "}
                    <span className="text-green-300">
                      "{data.title}"
                    </span>
                    <span className="text-white">,</span>
                  </p>

                  <p className="pl-5">
                    <span className="text-slate-300">passion:</span>{" "}
                    <span className="text-green-300">
                      "Building useful things"
                    </span>
                    <span className="text-white">,</span>
                  </p>

                  <p className="pl-5">
                    <span className="text-slate-300">skills:</span>{" "}
                    <span className="text-yellow-300">[</span>
                  </p>

                  <p className="pl-10 text-cyan-300">
                    "React",
                  </p>

                  <p className="pl-10 text-cyan-300">
                    "Next.js",
                  </p>

                  <p className="pl-10 text-cyan-300">
                    "Node.js",
                  </p>

                  <p className="pl-10 text-cyan-300">
                    "Database",
                  </p>

                  <p className="pl-5">
                    <span className="text-yellow-300">]</span>
                  </p>

                  <p>
                    <span className="text-yellow-300">{"}"}</span>
                    <span className="text-white">;</span>
                  </p>

                  <div className="pt-3">
                    <span className="text-purple-400">export default</span>{" "}
                    <span className="text-blue-300">developer</span>
                    <span className="animate-pulse text-white">▋</span>
                  </div>
                </div>
              </div>

              {/* Bottom Status */}
              <div className="flex items-center justify-between px-3 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Ready to build
                </div>

                <span className="text-xs text-muted-foreground">
                  TypeScript · Next.js
                </span>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -left-8 top-12 hidden rounded-2xl border border-border bg-card p-4 shadow-xl lg:block">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Code2 className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Clean Code
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Modern solutions
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-5 hidden rounded-2xl border border-border bg-card p-4 shadow-xl lg:block">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                  <Sparkles className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Creative Thinking
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Turning ideas into reality
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden justify-center pb-10 md:flex">
          <a
            href="#about"
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Scroll to explore
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}