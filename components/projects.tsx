
"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Github, Sparkles, ArrowUpRight } from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-data";

interface Project {
  name: string;
  description: string;
  technologies: string[];
  features: string[];
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setProjects(data.projects);
  }, []);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-slate-200/70 bg-white py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
              My Work
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Featured <span className="text-teal-600">Projects</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            A selection of projects showcasing my development skills,
            creativity, and passion for building useful digital experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8"
            >
              {/* Project Number */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white transition-colors group-hover:bg-teal-600">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-600" />
              </div>

              {/* Project Info */}
              <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {project.name}
              </h3>

              <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-7">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Technologies
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-7">
                <h4 className="mb-3 text-sm font-semibold text-slate-900">
                  Key Features
                </h4>

                <ul className="space-y-2.5">
                  {project.features.map((feature, idx) => (
                    <li
                      key={`${project.name}-feature-${idx}`}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Accent */}
              <div className="mt-auto border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Github className="h-4 w-4" />
                  <span>Project Showcase</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {projects.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-slate-400" />
            <h3 className="text-lg font-semibold text-slate-800">
              Projects coming soon
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Exciting projects are being added.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
