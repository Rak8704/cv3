
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import {
  BriefcaseBusiness,
  CalendarDays,
  Sparkles,
} from "lucide-react";

interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  responsibilities: string[];
}

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setExperiences(data.experience);
  }, []);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-slate-200/70 bg-slate-50/70 py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
              Career Journey
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            My <span className="text-teal-600">Experience</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            My professional journey, the roles I&apos;ve taken on,
            and the experience I&apos;ve gained along the way.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {experiences.length > 0 && (
            <div className="absolute left-5 top-8 bottom-8 w-px bg-slate-200 sm:left-7" />
          )}

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <article
                key={`${exp.company}-${index}`}
                className="group relative pl-14 sm:pl-16"
              >
                {/* Timeline Marker */}
                <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-slate-50 bg-teal-600 text-white shadow-sm transition-transform group-hover:scale-110 sm:h-14 sm:w-14">
                  <BriefcaseBusiness className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                {/* Experience Card */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8">
                  {/* Header */}
                  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        {exp.position}
                      </h3>

                      <p className="mt-1.5 text-base font-medium text-teal-700">
                        {exp.company}
                      </p>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
                      <CalendarDays className="h-3.5 w-3.5 text-teal-600" />
                      {exp.duration}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  {exp.responsibilities.length > 0 && (
                    <div className="border-t border-slate-100 pt-5">
                      <h4 className="mb-4 text-sm font-semibold text-slate-900">
                        Key Responsibilities
                      </h4>

                      <ul className="space-y-3">
                        {exp.responsibilities.map((resp, respIdx) => (
                          <li
                            key={`${index}-${respIdx}`}
                            className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {experiences.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <BriefcaseBusiness className="mx-auto mb-4 h-8 w-8 text-slate-400" />

              <h3 className="text-lg font-semibold text-slate-800">
                Experience coming soon
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Professional experience will be added here.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
