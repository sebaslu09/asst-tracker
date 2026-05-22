"use client";
import { useState, useEffect, useRef } from "react";
import { useBTCPrice } from "@/hooks/useBTCPrice";
import { useASSTPrice } from "@/hooks/useASSTPrice";
import { calculateCEBE, calculatePremiumDiscount } from "@/lib/calculations";
import { FUNDAMENTALS, BTC_SLIDER_MIN, BTC_SLIDER_MAX } from "@/lib/constants";

function fmt(n: number, d = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

interface EditableInput {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step: number;
  min: number;
  format: (v: number) => string;
}

function EditableField({ label, value, onChange, step, min, format }: EditableInput) {
  const [editing, setEditing] = useState(false);
  const [raw, setRaw] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const startEdit = () => {
    setRaw(value.toString());
    setEditing(true);
    setTimeout(() => inputRef.current?.select(), 10);
  };

  const commit = () => {
    const parsed = parseFloat(raw.replace(/,/g, ""));
    if (!isNaN(parsed) && parsed >= min) onChange(parsed);
    setEditing(false);
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-zinc-500 text-xs uppercase tracking-wider">{label}</label>
      {editing ? (
        <input
          ref={inputRef}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
          className="bg-zinc-800 border border-zinc-600 rounded px-2 py-1 text-sm text-white w-full focus:outline-none focus:border-bitcoin"
        />
      ) : (
        <button
          onClick={startEdit}
          className="text-left text-sm text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded px-2 py-1 transition-colors"
        >
          {format(value)}
        </button>
      )}
    </div>
  );
}

export default function CEBESlider() {
  const { price: liveBTC } = useBTCPrice();
  const { price: liveASST } = useASSTPrice();

  const [sliderBTC, setSliderBTC] = useState(80_500);
  const [totalBTC, setTotalBTC] = useState(FUNDAMENTALS.totalBTC);
  const [debtPreferred, setDebtPreferred] = useState(FUNDAMENTALS.debtAndPreferredUSD);
  const [basicShares, setBasicShares] = useState(FUNDAMENTALS.basicShares);
  const [cebeMultiple, setCebeMultiple] = useState(FUNDAMENTALS.cebeMultiple);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (liveBTC && !synced) {
      setSliderBTC(liveBTC);
      setSynced(true);
    }
  }, [liveBTC, synced]);

  const fundamentals = { totalBTC, debtAndPreferredUSD: debtPreferred, basicShares, cebeMultiple, monthlyRaiseUSD: FUNDAMENTALS.monthlyRaiseUSD };
  const cebe = calculateCEBE(sliderBTC, fundamentals);
  const asstForComparison = liveASST ?? null;
  const premiumPct = asstForComparison ? calculatePremiumDiscount(asstForComparison, cebe.impliedASST) : null;

  const sliderProgress = ((sliderBTC - BTC_SLIDER_MIN) / (BTC_SLIDER_MAX - BTC_SLIDER_MIN)) * 100;

  const zoneColor =
    premiumPct === null ? "text-zinc-400"
    : premiumPct < -5 ? "text-green-400"
    : premiumPct > 5 ? "text-red-400"
    : "text-yellow-400";

  const zoneBg =
    premiumPct === null ? "bg-zinc-800/50 border-zinc-700"
    : premiumPct < -5 ? "bg-green-900/30 border-green-700/50"
    : premiumPct > 5 ? "bg-red-900/30 border-red-700/50"
    : "bg-yellow-900/30 border-yellow-700/50";

  return (
    <section id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-zinc-800/50">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">CEBE Interactive Calculator</h2>
        <p className="text-zinc-400">
          Drag the BTC price slider to see how intrinsic value responds in real time.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Slider panel */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-zinc-400 text-xs uppercase tracking-widest mb-1">BTC Price</p>
              <p className="text-3xl font-bold text-bitcoin">${sliderBTC.toLocaleString()}</p>
            </div>
            {liveBTC && (
              <button
                onClick={() => setSliderBTC(liveBTC)}
                className="text-xs text-bitcoin border border-bitcoin/30 hover:bg-bitcoin/10 rounded-full px-3 py-1 transition-colors"
              >
                Snap to live ${liveBTC.toLocaleString()}
              </button>
            )}
          </div>

          <div className="relative mb-8">
            <input
              type="range"
              min={BTC_SLIDER_MIN}
              max={BTC_SLIDER_MAX}
              step={500}
              value={sliderBTC}
              onChange={(e) => setSliderBTC(Number(e.target.value))}
              style={{ "--range-progress": `${sliderProgress}%` } as React.CSSProperties}
              className="w-full"
            />
            <div className="flex justify-between text-zinc-600 text-xs mt-1">
              <span>${(BTC_SLIDER_MIN / 1000).toFixed(0)}k</span>
              <span>${(BTC_SLIDER_MAX / 1000).toFixed(0)}k</span>
            </div>
          </div>

          {/* Quick-select buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[80_500, 100_000, 120_000, 150_000, 200_000, 250_000, 300_000].map((v) => (
              <button
                key={v}
                onClick={() => setSliderBTC(v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  sliderBTC === v
                    ? "bg-bitcoin text-black border-bitcoin"
                    : "text-zinc-400 border-zinc-700 hover:border-bitcoin hover:text-bitcoin"
                }`}
              >
                ${(v / 1000).toFixed(0)}k
              </button>
            ))}
          </div>

          {/* Output metrics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-zinc-800/60 rounded-xl">
              <p className="text-zinc-500 text-xs mb-1">CEBE (sats)</p>
              <p className="text-xl font-bold text-amber-400">{Math.round(cebe.cebeSats).toLocaleString()}</p>
              <p className="text-zinc-600 text-xs">per share</p>
            </div>
            <div className="text-center p-3 bg-zinc-800/60 rounded-xl">
              <p className="text-zinc-500 text-xs mb-1">CEBE (USD)</p>
              <p className="text-xl font-bold text-amber-300">${fmt(cebe.cebeUSD)}</p>
              <p className="text-zinc-600 text-xs">per share</p>
            </div>
            <div className="text-center p-3 bg-zinc-800/60 rounded-xl">
              <p className="text-zinc-500 text-xs mb-1">Implied ASST</p>
              <p className="text-xl font-bold text-white">${fmt(cebe.impliedASST)}</p>
              <p className="text-zinc-600 text-xs">@ {cebeMultiple}× multiple</p>
            </div>
          </div>
        </div>

        {/* Right panel: premium/discount + controls */}
        <div className="flex flex-col gap-4">
          {/* Premium/discount */}
          <div className={`rounded-2xl border p-5 ${zoneBg}`}>
            <p className="text-zinc-400 text-xs uppercase tracking-widest mb-2">vs Market Price</p>
            {asstForComparison && premiumPct !== null ? (
              <>
                <p className={`text-3xl font-black ${zoneColor}`}>
                  {premiumPct > 0 ? "+" : ""}
                  {fmt(premiumPct, 1)}%
                </p>
                <p className={`text-sm mt-1 ${zoneColor}`}>
                  {premiumPct < -5 ? "Trading at DISCOUNT to NAV" : premiumPct > 5 ? "Trading at PREMIUM to NAV" : "Near fair value"}
                </p>
                <p className="text-zinc-500 text-xs mt-2">
                  Market ${fmt(asstForComparison)} · Implied ${fmt(cebe.impliedASST)}
                </p>
              </>
            ) : (
              <p className="text-zinc-500 text-sm">ASST market price unavailable</p>
            )}
          </div>

          {/* BTC math breakdown */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-sm">
            <p className="text-zinc-400 font-semibold mb-3">BTC Breakdown</p>
            <div className="space-y-2 text-zinc-400">
              <div className="flex justify-between">
                <span>Total BTC held</span>
                <span className="text-white font-medium">{totalBTC.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Senior claims (BTC)</span>
                <span className="text-red-400 font-medium">−{fmt(cebe.seniorClaimsInBTC, 1)}</span>
              </div>
              <div className="flex justify-between border-t border-zinc-700 pt-2">
                <span>Net BTC for common</span>
                <span className="text-green-400 font-bold">{fmt(cebe.netBTCForCommon, 1)}</span>
              </div>
            </div>
          </div>

          {/* Adjustable inputs */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-zinc-400 font-semibold mb-3 text-sm">Adjust Inputs</p>
            <div className="space-y-3">
              <EditableField
                label="BTC Held"
                value={totalBTC}
                onChange={setTotalBTC}
                step={100}
                min={1}
                format={(v) => v.toLocaleString()}
              />
              <EditableField
                label="Debt + Preferred ($)"
                value={debtPreferred}
                onChange={setDebtPreferred}
                step={1_000_000}
                min={0}
                format={(v) => `$${(v / 1e6).toFixed(1)}M`}
              />
              <EditableField
                label="Basic Shares"
                value={basicShares}
                onChange={setBasicShares}
                step={1_000_000}
                min={1}
                format={(v) => `${(v / 1e6).toFixed(2)}M`}
              />
              <EditableField
                label="CEBE Multiple"
                value={cebeMultiple}
                onChange={setCebeMultiple}
                step={0.1}
                min={0.1}
                format={(v) => `${v.toFixed(2)}×`}
              />
            </div>
            <button
              onClick={() => {
                setTotalBTC(FUNDAMENTALS.totalBTC);
                setDebtPreferred(FUNDAMENTALS.debtAndPreferredUSD);
                setBasicShares(FUNDAMENTALS.basicShares);
                setCebeMultiple(FUNDAMENTALS.cebeMultiple);
              }}
              className="mt-3 w-full text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-700 hover:border-zinc-500 rounded-lg py-1.5 transition-colors"
            >
              Reset to defaults
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
