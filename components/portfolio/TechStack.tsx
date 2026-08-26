import {
  BarChart3,
  BrainCog,
  Coffee,
  Container,
  Database,
  PieChart,
  Sheet,
  type LucideIcon,
} from "lucide-react";
import {
  SiCplusplus,
  SiFigma,
  SiGithub,
  SiPython,
  SiPytorch,
  SiTensorflow,
} from "react-icons/si";
import type { IconType } from "react-icons";
import Reveal from "./Reveal";

const GROUPS: {
  icon: LucideIcon;
  title: string;
  items: { label: string; icon: LucideIcon | IconType; color: string }[];
}[] = [
  {
    icon: BarChart3,
    title: "Analytics & BI",
    items: [
      { label: "SQL", icon: Database, color: "#4E9BCD" },
      { label: "Power BI", icon: PieChart, color: "#F2C811" },
      { label: "Tableau", icon: BarChart3, color: "#E97627" },
      { label: "Excel", icon: Sheet, color: "#21A366" },
    ],
  },
  {
    icon: BrainCog,
    title: "Machine Learning & AI",
    items: [
      { label: "Python", icon: SiPython, color: "#3776AB" },
      { label: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { label: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { label: "Deep Learning (CNN)", icon: BrainCog, color: "#A78BFA" },
    ],
  },
  {
    icon: Container,
    title: "Engineering & Tools",
    items: [
      { label: "Git / GitHub", icon: SiGithub, color: "#F05032" },
      { label: "C++", icon: SiCplusplus, color: "#00599C" },
      { label: "Java", icon: Coffee, color: "#F89820" },
      { label: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="py-20 sm:py-28">
      <div className="mb-10 max-w-2xl">
        <span className="font-mono text-xs text-cyan-400">
          [ CAPABILITIES ]
        </span>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
          Technical Stack
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 80}>
            <div className="h-full rounded border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-zinc-700">
              <group.icon size={18} className="text-emerald-400" />
              <h3 className="mt-4 text-sm font-semibold text-zinc-100">
                {group.title}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="group flex items-center gap-2 rounded border border-zinc-800 bg-zinc-950 px-2.5 py-2 transition-colors hover:border-[var(--brand)] hover:bg-zinc-900"
                    style={
                      {
                        "--brand": item.color,
                      } as React.CSSProperties
                    }
                  >
                    <item.icon
                      size={14}
                      className="shrink-0"
                      style={{ color: item.color }}
                    />
                    <span className="font-mono text-[11px] leading-tight text-zinc-300">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
