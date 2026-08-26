import Reveal from "./Reveal";

const TIMELINE = [
  {
    period: "May 2025 — Present",
    role: "Data Analyst",
    org: "BPR Gunung Rizki — Semarang, Indonesia",
    points: [
      "Built and deployed 3 BI dashboards across 20 branches, giving management real-time visibility into Rp1.2T in operational assets.",
      "Redesigned weekly reporting workflow, cutting preparation time from 8 to 3 hours while adding risk-exposure metrics.",
      "Awarded \"Best Rookie of the Year 2025\" out of 20 employees.",
    ],
  },
  {
    period: "Sep 2023 — Feb 2025",
    role: "Teaching & Mentor Assistant",
    org: "Bengkel Koding — Semarang, Indonesia",
    points: [
      "Mentored 50 students in Data Science, achieving 100% completion rate and an average assessment score of 89/100.",
      "Authored 70%+ of curriculum content for Data Science and Deep Learning modules used by 3 cohorts.",
    ],
  },
  {
    period: "Oct 2023 — Feb 2025",
    role: "Research Assistant",
    org: "DREAMS (Dinus Research Group for AI in Medical Science) — Semarang, Indonesia",
    points: [
      "Developed a CNN-based deep learning model (TensorFlow/PyTorch) for lymphoma sub-type classification, achieving 99% accuracy.",
      "Published findings at the IEEE iSemantic Conference.",
    ],
  },
  {
    period: "Apr 2024 — May 2024",
    role: "Product Designer & iOS Developer",
    org: "Apple Developer Academy — Surabaya, Indonesia",
    points: [
      "Designed and prototyped a wall-paint selection app in Figma, coded in SwiftUI/Xcode, as part of a 5-person team.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mb-10 max-w-2xl">
        <span className="font-mono text-xs text-cyan-400">
          [ TRACK RECORD ]
        </span>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
          Experience
        </h2>
      </div>

      <div className="space-y-0 border-l border-zinc-800">
        {TIMELINE.map((entry, i) => (
          <Reveal key={entry.role} delay={i * 80}>
            <div className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <p className="font-mono text-xs text-zinc-500">
                {entry.period}
              </p>
              <h3 className="mt-1 text-base font-semibold text-zinc-100">
                {entry.role}
              </h3>
              <p className="font-mono text-xs text-zinc-500">{entry.org}</p>
              <ul className="mt-3 space-y-1.5">
                {entry.points.map((point) => (
                  <li key={point} className="text-sm text-zinc-400">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
