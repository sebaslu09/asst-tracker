"use client";
import { useBTCPrice } from "@/hooks/useBTCPrice";
import { useASSTPrice } from "@/hooks/useASSTPrice";
import { calculateCEBE, calculatePremiumDiscount } from "@/lib/calculations";
import { FUNDAMENTALS } from "@/lib/constants";

function StatCard({
  label,
  value,
  sub,
  loading,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  loading?: boolean;
  accent?: string;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col gap-1">
      <span className="text-zinc-400 text-xs uppercase tracking-widest font-medium">{label}</span>
      {loading ? (
        <div className="h-8 w-28 bg-zinc-800 rounded animate-pulse mt-1" />
      ) : (
        <span className={`text-2xl font-bold tracking-tight ${accent ?? "text-white"}`}>{value}</span>
      )}
      {sub && <span className="text-zinc-500 text-xs">{sub}</span>}
    </div>
  );
}

function PremiumBadge({ pct }: { pct: number }) {
  const isDiscount = pct < 0;
  const isNear = Math.abs(pct) < 5;
  const color = isNear ? "text-yellow-400 bg-yellow-400/10 border-yellow-400/30"
    : isDiscount ? "text-green-400 bg-green-400/10 border-green-400/30"
    : "text-red-400 bg-red-400/10 border-red-400/30";
  const label = isNear ? "NEAR FAIR VALUE" : isDiscount ? "DISCOUNT" : "PREMIUM";

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold ${color}`}>
      <span>{label}</span>
      <span className="text-lg font-bold">
        {isDiscount ? "" : "+"}
        {pct.toFixed(1)}%
      </span>
    </div>
  );
}

export default function LiveDashboard() {
  const { price: btcPrice, loading: btcLoading, error: btcError, lastUpdated } = useBTCPrice();
  const { price: asstPrice, loading: asstLoading } = useASSTPrice();

  const cebe = btcPrice ? calculateCEBE(btcPrice) : null;
  const premiumPct =
    asstPrice && cebe ? calculatePremiumDiscount(asstPrice, cebe.impliedASST) : null;

  const fmt = (n: number, decimals = 2) =>
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            $ASST Intrinsic Value
          </h1>
          {btcPrice && (
            <span className="px-2 py-0.5 bg-bitcoin/10 border border-bitcoin/30 text-bitcoin text-xs rounded font-medium">
              BTC ${btcPrice.toLocaleString()}
            </span>
          )}
        </div>
        <p className="text-zinc-400 max-w-2xl">
          Real-time CEBE (Common Equity per Bitcoin Equivalent) — the true per-share Bitcoin value of
          Strive Inc, net of all senior obligations.
        </p>
        {btcError && (
          <p className="mt-2 text-red-400 text-sm">{btcError}</p>
        )}
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="BTC Price"
          value={btcPrice ? `$${btcPrice.toLocaleString()}` : "—"}
          sub="via CoinGecko · 30s refresh"
          loading={btcLoading}
          accent="text-bitcoin"
        />
        <StatCard
          label="ASST Market Price"
          value={asstPrice ? `$${fmt(asstPrice)}` : "—"}
          sub={asstLoading ? "fetching..." : "via Yahoo Finance · 60s refresh"}
          loading={asstLoading}
        />
        <StatCard
          label="CEBE (sats/share)"
          value={cebe ? `${Math.round(cebe.cebeSats).toLocaleString()}` : "—"}
          sub="net BTC per common share"
          loading={btcLoading}
          accent="text-amber-400"
        />
        <StatCard
          label="CEBE (USD/share)"
          value={cebe ? `$${fmt(cebe.cebeUSD)}` : "—"}
          sub={`× ${FUNDAMENTALS.cebeMultiple}x multiple`}
          loading={btcLoading}
          accent="text-amber-300"
        />
      </div>

      {/* Implied price + premium/discount hero */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-zinc-400 text-sm uppercase tracking-widest font-medium mb-1">
            Implied ASST Price (CEBE × Multiple)
          </p>
          {btcLoading ? (
            <div className="h-12 w-40 bg-zinc-800 rounded animate-pulse" />
          ) : (
            <p className="text-5xl font-black tracking-tight text-white">
              {cebe ? `$${fmt(cebe.impliedASST)}` : "—"}
            </p>
          )}
          <p className="text-zinc-500 text-sm mt-1">
            BTC held: {FUNDAMENTALS.totalBTC.toLocaleString()} ·
            Debt+Preferred: ${(FUNDAMENTALS.debtAndPreferredUSD / 1e6).toFixed(1)}M ·
            Basic shares: {(FUNDAMENTALS.basicShares / 1e6).toFixed(2)}M
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          {premiumPct !== null ? (
            <>
              <PremiumBadge pct={premiumPct} />
              <p className="text-zinc-500 text-xs text-right">
                Market ${fmt(asstPrice!)} vs implied ${fmt(cebe!.impliedASST)}
              </p>
            </>
          ) : (
            <p className="text-zinc-500 text-sm">ASST price unavailable</p>
          )}
          {lastUpdated && (
            <p className="text-zinc-600 text-xs">
              Updated {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>
      </div>

      {/* Formula callout */}
      <div className="mt-4 p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-500 font-mono leading-relaxed">
        <span className="text-zinc-400 font-semibold">CEBE formula: </span>
        Senior Claims = (Debt + Preferreds) / BTC Price
        <span className="mx-2 text-zinc-700">·</span>
        CEBE = (Total BTC − Senior Claims) / Basic Shares
        <span className="mx-2 text-zinc-700">·</span>
        Implied = CEBE × BTC Price × Multiple
      </div>
    </section>
  );
}
