"use client";

import { useState } from "react";
import { Check, Copy, FolderGit2, Link2 } from "lucide-react";

const EMAIL = "azizu.rozaki@gmail.com";

const LINKS = [
  { label: "github.com/azizuahmad", icon: FolderGit2, href: "https://github.com/azizuahmad" },
  { label: "linkedin.com/in/azizuahmad", icon: Link2, href: "https://linkedin.com/in/azizuahmad" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — no-op, email remains visible for manual copy.
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mb-10 max-w-2xl">
        <span className="font-mono text-xs text-cyan-400">[ CONTACT ]</span>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
          Let&apos;s Build Something
        </h2>
      </div>

      <div className="overflow-hidden rounded border border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-950/60 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-xs text-zinc-500">
            contact.sh
          </span>
        </div>

        <div className="space-y-3 p-6 font-mono text-sm sm:p-8">
          <p className="text-zinc-500">
            <span className="text-emerald-400">$</span> whoami
          </p>
          <p className="pl-4 text-zinc-200">Azizu Ahmad Rozaki — Data Analyst & AI Practitioner</p>

          <p className="pt-3 text-zinc-500">
            <span className="text-emerald-400">$</span> cat location.txt
          </p>
          <p className="pl-4 text-zinc-200">
            Semarang, Indonesia — Open to Relocate / Remote
          </p>

          <p className="pt-3 text-zinc-500">
            <span className="text-emerald-400">$</span> cat email.txt
          </p>
          <div className="flex items-center gap-3 pl-4">
            <span className="text-zinc-200">{EMAIL}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 px-2 py-1 text-xs text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-50"
            >
              {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy Email"}
            </button>
          </div>

          <p className="pt-3 text-zinc-500">
            <span className="text-emerald-400">$</span> ls ./profiles
          </p>
          <div className="flex flex-col gap-2 pl-4">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex w-fit items-center gap-2 text-zinc-300 transition-colors hover:text-cyan-400"
              >
                <link.icon size={14} />
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
