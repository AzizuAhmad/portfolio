"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, FileText, FolderGit2, Lock } from "lucide-react";
import Reveal from "./Reveal";

type CaseStudy = {
  tag: string;
  title: string;
  problem: string;
  stack: string[];
  impact: string[];
  githubUrl?: string;
  paperUrl?: string;
  note?: string;
  image?: string;
  imageAlt?: string;
};

const CASE_STUDIES: CaseStudy[] = [
  {
    tag: "[AI-AUTOMATION / FINANCE-OPS]",
    title: "LokaRecon — AI Bank Reconciliation Assistant",
    problem:
      "Finance staff reconciled Cash Reports against scanned bank statements and transfer-receipt photos by hand — ~47 seconds per row, with balance gaps left unexplained.",
    stack: ["FastAPI", "Gemini", "Pandas", "RapidFuzz", "React", "Pytest"],
    impact: [
      "Led the rule-based matching & balancing engine — top committer on the team",
      "100% status accuracy vs. hand-labeled answer key (2 bank accounts)",
      "84 rows + balancing in ~0.13s vs. ~66 min manually; Rp0 left unexplained",
    ],
    note: "Private repository — ReWork Academy AI Engineering team final project",
    image: "/case-studies/lokarecon.svg",
    imageAlt:
      "LokaRecon pipeline — Cash Report, bank statement and receipts flow into a rule-based matching engine with four statuses and balancing",
  },
  {
    tag: "[CREDIT-RISK / BI]",
    title: "Collection Scoring Dashboard",
    problem:
      "BPR Gunung Rizki needed a systematic way to prioritize which delinquent borrowers (collectibility 3–5) to collect from first.",
    stack: ["XGBoost", "FastAPI", "Tailwind CSS", "Chart.js"],
    impact: [
      "AUC-ROC 0.962 predicting 3-month recovery probability",
      "Powers daily collection prioritization across branches",
    ],
    note: "Private — real customer data (BPR Gunung Rizki)",
    image: "/case-studies/collection.jpg",
    imageAlt:
      "Collection Priority Dashboard — sensitive figures blurred for confidentiality",
  },
  {
    tag: "[RETAIL-ANALYTICS]",
    title: "Store Performance & Churn Diagnosis",
    problem:
      "Aggregate sales figures across two stores masked a growing member-retention problem hidden in 159k+ transactions.",
    stack: ["Tableau", "SQL"],
    impact: [
      "Uncovered 48% silent member churn (3,644 members)",
      "Flagged Rp466M in at-risk revenue",
    ],
    githubUrl: "https://github.com/AzizuAhmad/AIEngineer/tree/main/tableau",
    image: "/case-studies/store-performance.jpg",
    imageAlt: "Tableau dashboard overview — revenue trend, regional and category breakdown",
  },
  {
    tag: "[RETAIL-ANALYTICS]",
    title: "Blinkit Store Performance (Power BI)",
    problem:
      "Aggregate sales data suggested Supermarket Type1 was outperforming — masking which store format was actually more efficient per outlet.",
    stack: ["Power BI", "DAX"],
    impact: [
      "Diagnosed outlet-count bias behind Supermarket Type1's sales lead",
      "Identified Grocery Store format as the true underperformer (-40% sales/outlet)",
    ],
    githubUrl: "https://github.com/AzizuAhmad/AIEngineer/tree/main/powerBI",
    image: "/case-studies/blinkit.jpg",
    imageAlt: "Blinkit Power BI dashboard — sales, ratings, and outlet breakdown",
  },
  {
    tag: "[SQL-ANALYTICS]",
    title: "Atliq Hardwares Sales Insights",
    problem:
      "Simulated management stakeholders needed regional and channel-level revenue insight buried in raw transactional data.",
    stack: ["SQL", "CTEs", "Window Functions"],
    impact: [
      "Delivered market coverage & discount-trend insights",
      "Channel-level revenue contribution analysis",
    ],
    githubUrl: "https://github.com/AzizuAhmad/AIEngineer/tree/main/MySQL",
  },
  {
    tag: "[DEEP-LEARNING / RESEARCH]",
    title: "Lymphoma Sub-Type Classification",
    problem:
      "Manual histopathology review for lymphoma sub-typing is slow and prone to inter-observer variability.",
    stack: ["Python", "TensorFlow", "PyTorch", "DenseNet-169"],
    impact: [
      "99.1% classification accuracy",
      "Published — IEEE iSemantic Conference 2024 (first author)",
    ],
    paperUrl: "https://doi.org/10.1109/iSemantic63362.2024.10762354",
    image: "/case-studies/lymphoma.jpg",
    imageAlt: "Grad-CAM visualization over a lymphoma histopathology sample",
  },
  {
    tag: "[PREDICTIVE-HEALTHCARE]",
    title: "AIStrokeGuard",
    problem:
      "Early stroke risk screening tools are rarely accessible outside clinical settings.",
    stack: ["Python", "Streamlit", "Scikit-Learn"],
    impact: [
      "Deployed as an interactive risk-screening web app",
      "Paired with a full MLOps monitoring pipeline",
    ],
    githubUrl: "https://github.com/AzizuAhmad/AIStrokeGuard",
    image: "/case-studies/aistrokeguard.jpg",
    imageAlt: "AIStrokeGuard Streamlit app — about page and risk-prediction inputs",
  },
  {
    tag: "[MLOPS]",
    title: "Stroke Prediction — MLOps Pipeline",
    problem:
      "A trained model without monitoring or containerized serving isn't production-ready.",
    stack: ["Docker", "Prometheus", "Grafana", "Scikit-Learn"],
    impact: [
      "End-to-end pipeline: training → containerized serving → monitoring",
      "Dicoding MLOps certification submission",
    ],
    githubUrl: "https://github.com/AzizuAhmad/StrokePredictionMLOPS",
    image: "/case-studies/stroke-mlops.jpg",
    imageAlt: "Grafana dashboard monitoring the deployed stroke model",
  },
  {
    tag: "[CLASSIFICATION]",
    title: "Heart Disease Classification",
    problem:
      "Early heart-disease risk flagging needed a lightweight, explainable classification baseline.",
    stack: ["Python", "Scikit-Learn"],
    impact: ["98.18% model accuracy", "Full EDA-to-model workflow"],
    note: "Private repository",
    image: "/case-studies/heart-disease.jpg",
    imageAlt: "Hungarian Heart Disease prediction app — user input and prediction form",
  },
  {
    tag: "[EDUCATION / CONTENT]",
    title: "Data Science & Deep Learning Curriculum",
    problem:
      "3 student cohorts needed structured, cohesive Data Science and Deep Learning course material.",
    stack: ["Curriculum Design", "Python", "Deep Learning"],
    impact: [
      "Authored 70%+ of course content",
      "Used across 3 cohorts — 50 students, 89/100 avg. score",
    ],
    note: "Bengkel Koding internal course material",
    image: "/case-studies/curriculum.jpg",
    imageAlt: "Deep Learning & Neural Network course module — Sentiment Analysis chapter",
  },
];

const PAGE_SIZE = 4;
const PAGE_COUNT = Math.ceil(CASE_STUDIES.length / PAGE_SIZE);

export default function CaseStudies() {
  const [page, setPage] = useState(0);
  const items = CASE_STUDIES.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section id="case-studies" className="py-20 sm:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono text-xs text-cyan-400">
            [ FEATURED WORK ]
          </span>
          <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
            Case Studies
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Dashboards, models, and pipelines shipped at work or published as
            research — ordered most recent first.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            aria-label="Previous page"
            className="flex h-7 w-7 items-center justify-center rounded border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100 disabled:opacity-30 disabled:hover:border-zinc-800 disabled:hover:text-zinc-400"
          >
            <ChevronLeft size={14} />
          </button>
          <span>
            {String(page + 1).padStart(2, "0")} / {String(PAGE_COUNT).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(PAGE_COUNT - 1, p + 1))}
            disabled={page === PAGE_COUNT - 1}
            aria-label="Next page"
            className="flex h-7 w-7 items-center justify-center rounded border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100 disabled:opacity-30 disabled:hover:border-zinc-800 disabled:hover:text-zinc-400"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((study, i) => (
          <Reveal key={study.title} delay={i * 60}>
            <article className="flex h-full flex-col overflow-hidden rounded border border-zinc-800 bg-zinc-900 transition-colors hover:border-zinc-700">
              {study.image && (
                <div className="relative aspect-video w-full shrink-0 bg-zinc-950">
                  <Image
                    src={study.image}
                    alt={study.imageAlt ?? study.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
              <span className="font-mono text-xs text-emerald-400">
                {study.tag}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-zinc-100">
                {study.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">{study.problem}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {study.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded border border-emerald-400/20 bg-emerald-400/5 p-3">
                <p className="font-mono text-[10px] text-emerald-400/80">
                  BUSINESS IMPACT
                </p>
                <ul className="mt-1.5 space-y-1">
                  {study.impact.map((line) => (
                    <li
                      key={line}
                      className="font-mono text-xs text-zinc-200"
                    >
                      → {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 border-t border-zinc-800 pt-4">
                {study.githubUrl && (
                  <a
                    href={study.githubUrl}
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-cyan-400"
                  >
                    <FolderGit2 size={13} />
                    GitHub
                  </a>
                )}
                {study.paperUrl && (
                  <a
                    href={study.paperUrl}
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-cyan-400"
                  >
                    <FileText size={13} />
                    Read Paper
                  </a>
                )}
                {!study.githubUrl && !study.paperUrl && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                    <Lock size={13} />
                    {study.note}
                  </span>
                )}
              </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
