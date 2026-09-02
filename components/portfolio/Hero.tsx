import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import Reveal from "./Reveal";

const METRICS = [
  { value: "IEEE", label: "Published Researcher" },
  { value: "Rp1.2T", label: "Operational Assets Tracked" },
  { value: "-62%", label: "Reporting Time Cut (8h → 3h)" },
  { value: "#1", label: "Rookie of the Year 2025 (of 20)" },
];

export default function Hero() {
  return (
    <section id="overview" className="bg-grid relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />

      <div className="relative">
        <div className="flex flex-col-reverse gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="min-w-0">
            <Reveal>
              <span className="inline-flex items-center rounded border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-emerald-400">
                [ DATA ANALYST × AI PRACTITIONER ]
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
                Azizu Ahmad Rozaki
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 max-w-2xl text-base text-zinc-400 sm:text-lg">
                Data Analyst with 1+ years of experience building BI
                dashboards, automating reporting workflows, and driving
                data-informed decisions across multi-entity operations
                serving 20,000+ users. Published IEEE researcher (99% model
                accuracy) with hands-on expertise in Python, SQL, Power BI,
                and Tableau.
              </p>
            </Reveal>

            <Reveal delay={170}>
              <p className="mt-3 font-mono text-xs text-zinc-500">
                Semarang, Indonesia — Open to Relocate / Remote
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#simulator"
                  className="inline-flex items-center gap-2 rounded bg-emerald-400 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-300"
                >
                  Test Interactive Sandbox
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-2 rounded border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-zinc-50"
                >
                  <FileText size={15} />
                  View Case Studies
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <div className="relative mx-auto w-44 shrink-0 sm:w-52 lg:mx-0 lg:w-64">
              <div className="absolute inset-x-0 top-4 -z-10 mx-auto h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
              <Image
                src="/profile/azizu.png"
                alt="Azizu Ahmad Rozaki"
                width={437}
                height={519}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={260}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded border border-zinc-800 bg-zinc-800 lg:grid-cols-4">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-zinc-950 px-5 py-5 transition-colors hover:bg-zinc-900"
              >
                <dt className="font-mono text-xs text-zinc-500">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-mono text-2xl font-semibold text-zinc-100">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
