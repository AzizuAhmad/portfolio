import { FileText } from "lucide-react";
import Reveal from "./Reveal";

type Publication = {
  role: "FIRST AUTHOR" | "CO-AUTHOR";
  title: string;
  venue: string;
  year: string;
  url?: string;
};

const PUBLICATIONS: Publication[] = [
  {
    role: "FIRST AUTHOR",
    title:
      "Lymphoma Sub-Type Classification Using DenseNet 169-Based Transfer Learning Architecture",
    venue: "IEEE iSemantic Conference",
    year: "2024",
    url: "https://doi.org/10.1109/iSemantic63362.2024.10762354",
  },
  {
    role: "CO-AUTHOR",
    title:
      "Accelerating Classification for IoT Attack Detection Using Decision Tree Model with Gini Impurity Tree-Based Feature Selection Technique",
    venue: "Jurnal Teknik Informatika (JUTIF) — Sinta 2",
    year: "2025",
    url: "https://garuda.kemdiktisaintek.go.id/documents/detail/5575449",
  },
  {
    role: "CO-AUTHOR",
    title:
      "Comparative Analysis of Vectorization Methods for Academic Supervisor Recommendations",
    venue: "Jurnal Teknologi Informasi dan Terapan (J-TIT)",
    year: "2024",
    url: "https://doi.org/10.25047/jtit.v11i2.438",
  },
];

export default function Publications() {
  return (
    <section id="publications" className="py-20 sm:py-28">
      <div className="mb-10 max-w-2xl">
        <span className="font-mono text-xs text-cyan-400">
          [ RESEARCH ]
        </span>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
          Publications
        </h2>
        <p className="mt-3 text-sm text-zinc-400 sm:text-base">
          Peer-reviewed work in applied machine learning, published while at
          DREAMS and Universitas Dian Nuswantoro.
        </p>
      </div>

      <div className="divide-y divide-zinc-800 rounded border border-zinc-800 bg-zinc-900">
        {PUBLICATIONS.map((pub, i) => (
          <Reveal key={pub.title} delay={i * 70}>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <span
                  className={`font-mono text-[10px] ${
                    pub.role === "FIRST AUTHOR"
                      ? "text-emerald-400"
                      : "text-zinc-500"
                  }`}
                >
                  [{pub.role}]
                </span>
                <h3 className="mt-1.5 text-sm font-semibold text-zinc-100 sm:text-base">
                  {pub.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {pub.venue} — {pub.year}
                </p>
              </div>

              {pub.url ? (
                <a
                  href={pub.url}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-500 hover:text-cyan-400 sm:ml-4"
                >
                  <FileText size={13} />
                  Read Paper
                </a>
              ) : (
                <span className="shrink-0 font-mono text-xs text-zinc-600 sm:ml-4">
                  link unavailable
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
