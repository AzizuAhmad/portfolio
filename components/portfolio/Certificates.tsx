"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageOff, X } from "lucide-react";
import Reveal from "./Reveal";

type Cert = {
  title: string;
  issuer: string;
  year: string;
  image?: string;
};

const CERTIFICATES: Cert[] = [
  {
    title: "Associate Data Scientist",
    issuer: "BNSP",
    year: "2024",
    image: "/certificates/bnsp.jpg",
  },
  {
    title: "Apple Foundation @ UC",
    issuer: "Apple Developer Academy",
    year: "2024",
    image: "/certificates/apple.jpg",
  },
  {
    title: "Data Science Internship",
    issuer: "Bengkel Koding, Universitas Dian Nuswantoro",
    year: "2024",
    image: "/certificates/bengkel-koding.jpg",
  },
  {
    title: "TOEFL",
    issuer: "CFLT, Universitas Dian Nuswantoro",
    year: "2025",
    image: "/certificates/toefl.jpg",
  },
];

const COURSEWORK: Cert[] = [
  {
    title: "Machine Learning Developer — Expert",
    issuer: "Lintasarta Cloudeka Digischool",
    year: "2024",
    image: "/certificates/course/lintasarta-mahir.jpg",
  },
  {
    title: "MLOps with Cloudeka",
    issuer: "Dicoding",
    year: "2024",
    image: "/certificates/course/mlops.jpg",
  },
  {
    title: "Belajar Pengembangan Machine Learning",
    issuer: "Dicoding",
    year: "2024",
    image: "/certificates/course/ml-development.jpg",
  },
  {
    title: "Machine Learning Developer — Intermediate",
    issuer: "Lintasarta Cloudeka Digischool",
    year: "2023",
    image: "/certificates/course/lintasarta-menengah.jpg",
  },
  {
    title: "Belajar Dasar Data Science",
    issuer: "Dicoding",
    year: "2024",
    image: "/certificates/course/datascience.jpg",
  },
  {
    title: "Belajar Dasar Visualisasi Data",
    issuer: "Dicoding",
    year: "2023",
    image: "/certificates/course/datavis.jpg",
  },
  {
    title: "Belajar Dasar SQL",
    issuer: "Dicoding",
    year: "2024",
    image: "/certificates/course/sql.jpg",
  },
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI · Coursera",
    year: "2021",
    image: "/certificates/course/ai-for-everyone.jpg",
  },
];

function Lightbox({ cert, onClose }: { cert: Cert; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!cert.image) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-zinc-50"
      >
        <X size={16} />
      </button>
      <div
        className="flex max-h-full max-w-2xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[78vh] w-full overflow-hidden rounded border border-zinc-700 bg-zinc-100">
          <Image
            src={cert.image}
            alt={cert.title}
            width={1400}
            height={1000}
            className="h-auto max-h-[78vh] w-full object-contain"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>
        <p className="mt-4 text-center font-mono text-xs text-zinc-400">
          {cert.title} — {cert.issuer} — {cert.year}
        </p>
      </div>
    </div>
  );
}

function CertThumb({ cert }: { cert: Cert }) {
  if (!cert.image) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-zinc-800 text-zinc-700">
        <ImageOff size={20} />
        <span className="font-mono text-[10px]">image pending</span>
      </div>
    );
  }
  return (
    <Image
      src={cert.image}
      alt={cert.title}
      fill
      className="object-contain p-3 transition-transform group-hover:scale-[1.03]"
      sizes="(max-width: 640px) 50vw, 25vw"
    />
  );
}

export default function Certificates() {
  const [lightbox, setLightbox] = useState<Cert | null>(null);

  return (
    <section id="certificates" className="py-20 sm:py-28">
      <div className="mb-10 max-w-2xl">
        <span className="font-mono text-xs text-cyan-400">
          [ CREDENTIALS ]
        </span>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
          Certificates
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {CERTIFICATES.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 60}>
            <button
              type="button"
              onClick={() => cert.image && setLightbox(cert)}
              disabled={!cert.image}
              className="group flex h-full w-full flex-col overflow-hidden rounded border border-zinc-800 bg-zinc-900 text-left transition-colors hover:border-zinc-700 disabled:cursor-default"
            >
              <div className="relative h-36 w-full bg-zinc-100 sm:h-44">
                <CertThumb cert={cert} />
              </div>
              <div className="border-t border-zinc-800 p-4">
                <h3 className="text-sm font-semibold text-zinc-100">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {cert.issuer} — {cert.year}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal delay={260}>
        <div className="mt-8 rounded border border-zinc-800 bg-zinc-900 p-5 sm:p-6">
          <p className="mb-4 font-mono text-xs text-zinc-500">
            ADDITIONAL COURSEWORK — {COURSEWORK.length} certificates
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {COURSEWORK.map((course) => (
              <button
                key={course.title}
                type="button"
                onClick={() => setLightbox(course)}
                className="group flex flex-col overflow-hidden rounded border border-zinc-800 bg-zinc-950 text-left transition-colors hover:border-zinc-600"
              >
                <div className="relative h-24 w-full bg-zinc-100 sm:h-28">
                  <Image
                    src={course.image!}
                    alt={course.title}
                    fill
                    className="object-contain p-1.5 transition-transform group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="border-t border-zinc-800 px-2 py-1.5">
                  <p className="truncate font-mono text-[10px] text-zinc-400">
                    {course.title}
                  </p>
                  <p className="truncate font-mono text-[9px] text-zinc-600">
                    {course.issuer} · {course.year}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {lightbox && (
        <Lightbox cert={lightbox} onClose={() => setLightbox(null)} />
      )}
    </section>
  );
}
