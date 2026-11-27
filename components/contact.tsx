
"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  ArrowUpRight,
  Send,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPortfolioData } from "@/lib/portfolio-data";

export default function Contact() {
  const [contactData, setContactData] = useState({
    email: "rakibulis420@gmail.com",
    phone: "+881339710410",
    location: "Bangladesh",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  });

  useEffect(() => {
    const data = getPortfolioData();
    setContactData(data.contact);
  }, []);

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: contactData.email,
      href: `mailto:${contactData.email}`,
      color: "bg-teal-50 text-teal-700",
    },
    {
      icon: Phone,
      label: "Phone",
      value: contactData.phone,
      href: `tel:${contactData.phone}`,
      color: "bg-blue-50 text-blue-700",
    },
    {
      icon: MapPin,
      label: "Location",
      value: contactData.location,
      href: "#",
      color: "bg-violet-50 text-violet-700",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Visit my GitHub",
      href: contactData.github,
      color: "bg-slate-100 text-slate-800",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: contactData.linkedin,
      color: "bg-sky-50 text-sky-700",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-200/70 bg-white py-20 md:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
              Get In Touch
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Let&apos;s Start a <span className="text-teal-600">Conversation</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            Have an exciting project, collaboration, or opportunity in mind?
            I&apos;d love to hear from you. Let&apos;s build something great
            together.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            const isExternal = method.href.startsWith("http");

            return (
              <a
                key={method.label}
                href={method.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${method.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                    {method.label}
                  </p>

                  <p className="truncate text-sm font-semibold text-slate-800 transition-colors group-hover:text-teal-700">
                    {method.value}
                  </p>
                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-600" />
              </a>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-slate-900 p-8 text-center sm:p-12 md:p-16">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-teal-400">
            <Send className="h-6 w-6" />
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Have a project in mind?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Whether it&apos;s a freelance project, a job opportunity, or
            simply connecting with another developer — my inbox is always open.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-teal-500 px-7 text-white hover:bg-teal-400"
            >
              <a href={`mailto:${contactData.email}`}>
                Send Me an Email
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/20 bg-transparent px-7 text-white hover:bg-white/10 hover:text-white"
            >
              <a href={`tel:${contactData.phone}`}>
                <Phone className="mr-2 h-4 w-4" />
                Call Me
              </a>
            </Button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for opportunities
          </div>
        </div>
      </div>
    </section>
  );
}
