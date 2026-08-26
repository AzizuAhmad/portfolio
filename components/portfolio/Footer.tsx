export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 font-mono text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} Azizu Ahmad Rozaki. Built with
          Next.js, Tailwind CSS &amp; Recharts.
        </p>
        <a
          href="#overview"
          className="text-zinc-400 transition-colors hover:text-emerald-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
