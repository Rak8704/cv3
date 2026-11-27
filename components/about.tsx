
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import { GraduationCap, Globe, Code2, Sparkles } from "lucide-react";

export default function About() {
  const [data, setData] = useState({
    bio: "",
    education: "",
  });

  useEffect(() => {
    const portfolioData = getPortfolioData();

    setData({
      bio: portfolioData.personal.bio,
      education: portfolioData.personal.education,
    });
  }, []);

  const languages = ["English", "Bangla", "Hindi"];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-slate-200/70 bg-white py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
              Get to know me
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            About <span className="text-teal-600">Me</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            A little about my journey, education, and passion for building
            digital experiences.
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Biography */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Code2 className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  My Journey
                </h3>
              </div>

              <p className="whitespace-pre-line text-base leading-8 text-slate-600">
                {data.bio}
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Currently, I focus on building responsive web applications using
                modern technologies like React, Node.js, and various databases.
                I believe in writing clean, maintainable code and staying
                updated with industry best practices.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                When I&apos;m not coding, I enjoy exploring new technologies,
                contributing to open-source projects, and sharing knowledge
                with the developer community.
              </p>
            </div>
          </div>

          {/* Education and Languages */}
          <div className="space-y-6">
            {/* Education */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  Education
                </h3>
              </div>

              <p className="text-base leading-7 text-slate-600">
                {data.education}
              </p>
            </div>

            {/* Languages */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Globe className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  Languages
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Personal Highlight */}
            <div className="rounded-3xl bg-slate-900 p-6 text-white sm:p-8">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal-400" />
                <span className="text-sm font-medium text-teal-400">
                  My Philosophy
                </span>
              </div>

              <p className="text-lg font-medium leading-8 text-slate-100">
                &quot;Building meaningful digital experiences through clean
                code, thoughtful design, and continuous learning.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
