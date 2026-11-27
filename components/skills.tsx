
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import {
  Code2,
  Database,
  Globe,
  Layers3,
  Sparkles,
  Users,
} from "lucide-react";

interface SkillCategory {
  category: string;
  skills: string[];
}

const softSkills = [
  "Communication",
  "Teamwork",
  "Problem-solving",
  "Leadership",
];

const categoryIcons = [Code2, Database, Globe, Layers3, Sparkles, Users];

export default function Skills() {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setSkillCategories(data.skills);
  }, []);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-slate-200/70 bg-slate-50/70 py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
              My Expertise
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Technical <span className="text-teal-600">Skills</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            Technologies and tools I use to turn ideas into reliable,
            scalable, and user-friendly digital products.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon =
              categoryIcons[index % categoryIcons.length];

            return (
              <div
                key={category.category}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5 sm:p-7"
              >
                {/* Category Header */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {category.category}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {category.skills.length} technologies
                    </p>
                  </div>
                </div>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Soft Skills */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Users className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Soft Skills
              </h3>
              <p className="text-sm text-slate-500">
                Beyond technical expertise
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                <span className="text-sm font-medium text-slate-700">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 flex items-center gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-4 sm:p-5">
          <Sparkles className="h-5 w-5 shrink-0 text-teal-600" />

          <p className="text-sm leading-6 text-slate-600">
            Always learning, continuously improving, and exploring new
            technologies to build better solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
