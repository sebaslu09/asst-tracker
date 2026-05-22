"use client";
import { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { useBTCPrice } from "@/hooks/useBTCPrice";
import { useASSTPrice } from "@/hooks/useASSTPrice";
import { generateProjection } from "@/lib/calculations";
import { FUNDAMENTALS, MONTHS } from "@/lib/constants";

const SCENARIO_CONFIGS = [
  { key: "flat", label: "BTC flat", color: "#ef4444", targetYE: null },
  { key: "s120k", label: "$120k YE", color: "#f59e0b", targetYE: 120_000 },
  { key: "s150k", label: "$150k YE", color: "#22c55e", targetYE: 150_000 },
  { key: "s200k", label: "$200k YE", color: "#3b82f6", targetYE: 200_000 },
  { key: "s250k", label: "$250k YE", color: "#a855f7", targetYE: 250_000 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-3 shadow-xl text-xs">
      <p className="text-zinc-400 font-semibold mb-2">{label}</p>
      {payload
        .filter((p: any) => p.value !== undefined)
        .sort((a: any, b: any) => b.value - a.value)
        .map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
            <span className="text-zinc-400">{p.name}:</span>
            <span className="text-white font-bold">${p.value.toFixed(2)}</span>
          </div>
        ))}
    </div>
  );
};

export default function ProjectionChart() {
  const { price: liveBTC } = useBTCPrice();
  const { price: liveASST } = useASSTPrice();
  const [monthlyRaise, setMonthlyRaise] = useState(FUNDAMENTALS.monthlyRaiseUSD);
  const [activeScenarios, setActiveScenarios] = useState(
    Object.fromEntries(SCENARIO_CONFIGS.map((s) => [s.key, true]))
  );

  const startBTC = liveBTC ?? 80_500;

  const chartData = useMemo(() => {
    const projections: Record<string, ReturnType<typeof generateProjection>> = {};
    for (const scenario of SCENARIO_CONFIGS) {
      if (activeScenarios[scenario.key]) {
        projections[scenario.key] = generateProjection(
          startBTC,
          scenario.targetYE,
          { ...FUNDAMENTALS, monthlyRaiseUSD: monthlyRaise }
        );
      }
    }

    return MONTHS.map((month, i) => {
      const row: Record<string, number | string> = { month };
      for (const [key, data] of Object.entries(projections)) {
        row[key] = parseFloat(data[i].impliedASST.toFixed(2));
      }
      return row;
    });
  }, [startBTC, monthlyRaise, activeScenarios]);

  const toggleScenario = (key: string) => {
    setActiveScenarios((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="projection" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-zinc-800/50">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Price Projection Scenarios</h2>
        <p className="text-zinc-400">
          Implied ASST price through Dec 2026, assuming ${(monthlyRaise / 1e6).toFixed(1)}M/month in BTC
          accumulation via preferred equity raises.{" "}
          {liveBTC && (
            <span className="text-bitcoin">Starting from live BTC: ${liveBTC.toLocaleString()}</span>
          )}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {SCENARIO_CONFIGS.map((s) => (
            <button
              key={s.key}
              onClick={() => toggleScenario(s.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                activeScenarios[s.key]
                  ? "border-transparent text-black"
                  : "border-zinc-700 text-zinc-500 bg-transparent"
              }`}
              style={activeScenarios[s.key] ? { background: s.color } : {}}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 sm:ml-auto">
          <label className="text-zinc-500 text-xs whitespace-nowrap">Monthly raise ($M)</label>
          <input
            type="number"
            value={(monthlyRaise / 1e6).toFixed(1)}
            onChange={(e) => setMonthlyRaise(parseFloat(e.target.value) * 1e6 || monthlyRaise)}
            step="5"
            min="1"
            className="w-20 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-sm text-white text-right focus:outline-none focus:border-bitcoin"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-6">
        <ResponsiveContainer width="100%" height={420}>
          <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#52525b"
              tick={{ fill: "#a1a1aa", fontSize: 12 }}
              axisLine={{ stroke: "#3f3f46" }}
            />
            <YAxis
              stroke="#52525b"
              tick={{ fill: "#a1a1aa", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}`}
              width={50}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "16px" }}
              formatter={(value, entry: any) => (
                <span style={{ color: entry.color, fontSize: 12 }}>{value}</span>
              )}
            />
            {liveASST && (
              <ReferenceLine
                y={liveASST}
                stroke="#52525b"
                strokeDasharray="4 4"
                label={{ value: `Market $${liveASST.toFixed(2)}`, fill: "#71717a", fontSize: 11, position: "insideTopRight" }}
              />
            )}
            {SCENARIO_CONFIGS.filter((s) => activeScenarios[s.key]).map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={s.color}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: s.color }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Assumptions note */}
      <p className="text-zinc-600 text-xs mt-3">
        Assumes Strive repeats ~${(monthlyRaise / 1e6).toFixed(1)}M monthly raise pace buying BTC each month.
        CEBE uses basic shares ({(FUNDAMENTALS.basicShares / 1e6).toFixed(2)}M) · CEBE multiple: {FUNDAMENTALS.cebeMultiple}×.
        Source: @AdamBLiv methodology.
      </p>
    </section>
  );
}
