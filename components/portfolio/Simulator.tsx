"use client";

import { useId, useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, Gauge, Timer } from "lucide-react";

const POINTS = 32;

/** Deterministic pseudo-random noise in [-1, 1], seeded by index. */
function noise(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

function generateSeries(sensitivity: number, volatility: number, threshold: number) {
  const noiseAmplitude = (volatility / 100) * 16;
  const alpha = Math.max(0.05, sensitivity / 100);
  const bias = ((threshold - 50) / 50) * 5;

  const data: { t: number; actual: number; predicted: number }[] = [];
  let predictedPrev = 50;

  for (let i = 0; i < POINTS; i++) {
    const actual = 50 + 20 * Math.sin(i / 4.2) + noiseAmplitude * noise(i);
    const predictedRaw = alpha * actual + (1 - alpha) * predictedPrev;
    const predicted = predictedRaw + bias;
    predictedPrev = predictedRaw;
    data.push({
      t: i,
      actual: Math.round(actual * 10) / 10,
      predicted: Math.round(predicted * 10) / 10,
    });
  }
  return data;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

type SliderProps = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
};

function Slider({ label, value, onChange, suffix = "" }: SliderProps) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="font-mono text-xs text-zinc-400">
          {label}
        </label>
        <span className="font-mono text-xs font-semibold text-emerald-400">
          {value}
          {suffix}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name: string; color: string }[];
  label?: number;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded border border-zinc-700 bg-zinc-900 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="mb-1 text-zinc-500">t = {label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export default function Simulator() {
  const [threshold, setThreshold] = useState(50);
  const [sensitivity, setSensitivity] = useState(50);
  const [volatility, setVolatility] = useState(30);

  const data = useMemo(
    () => generateSeries(sensitivity, volatility, threshold),
    [sensitivity, volatility, threshold],
  );

  const metrics = useMemo(() => {
    const precision = clamp(
      0.5 + (threshold / 100) * 0.45 - (volatility / 100) * 0.1,
      0.3,
      0.99,
    );
    const recall = clamp(
      0.95 - (threshold / 100) * 0.5 - (volatility / 100) * 0.15 + (sensitivity / 100) * 0.1,
      0.25,
      0.97,
    );
    const latencyMs = Math.round(
      18 + (sensitivity / 100) * 40 + (volatility / 100) * 25,
    );
    return {
      precision: (precision * 100).toFixed(1),
      recall: (recall * 100).toFixed(1),
      latencyMs,
    };
  }, [threshold, sensitivity, volatility]);

  return (
    <section id="simulator" className="py-20 sm:py-28">
      <div className="mb-10 max-w-2xl">
        <span className="font-mono text-xs text-cyan-400">
          [ INTERACTIVE DEMO ]
        </span>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">
          Collection Risk &amp; Recovery Simulator
        </h2>
        <p className="mt-3 text-sm text-zinc-400 sm:text-base">
          A recovery-probability threshold trade-off, in the same shape as
          the scoring model behind my{" "}
          <a href="#case-studies" className="text-cyan-400 hover:underline">
            Collection Scoring Dashboard
          </a>{" "}
          case study. Adjust the sliders to see precision, recall, and
          latency react live.
        </p>
        <p className="mt-2 font-mono text-xs text-zinc-500">
          Illustrative simulation with synthetic data — not the real BPR
          production model or customer data.
        </p>
      </div>

      <div className="overflow-hidden rounded border border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-950/60 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-xs text-zinc-500">
            collection_scoring_sim.py — illustrative
          </span>
        </div>

        <div className="grid gap-8 p-5 lg:grid-cols-[260px_1fr] lg:gap-6 lg:p-6">
          <div className="flex flex-col gap-6 lg:border-r lg:border-zinc-800 lg:pr-6">
            <Slider label="RECOVERY THRESHOLD" value={threshold} onChange={setThreshold} suffix="%" />
            <Slider label="MODEL SENSITIVITY" value={sensitivity} onChange={setSensitivity} suffix="%" />
            <Slider label="PORTFOLIO VOLATILITY" value={volatility} onChange={setVolatility} suffix="%" />

            <div className="mt-2 grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-2">
              <div className="rounded border border-zinc-800 bg-zinc-950 p-3">
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <Gauge size={13} />
                  <span className="font-mono text-[10px]">PRECISION</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-cyan-400">
                  {metrics.precision}%
                </p>
              </div>
              <div className="rounded border border-zinc-800 bg-zinc-950 p-3">
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <Activity size={13} />
                  <span className="font-mono text-[10px]">RECALL</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-emerald-400">
                  {metrics.recall}%
                </p>
              </div>
              <div className="rounded border border-zinc-800 bg-zinc-950 p-3">
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <Timer size={13} />
                  <span className="font-mono text-[10px]">LATENCY</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-zinc-100">
                  {metrics.latencyMs}ms
                </p>
              </div>
            </div>
          </div>

          <div className="h-72 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="t"
                  tick={{ fill: "#71717a", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  stroke="#3f3f46"
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  stroke="#3f3f46"
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#a1a1aa" }}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual Recovery"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  name="Model Score"
                  stroke="#34d399"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
