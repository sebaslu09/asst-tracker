export default function SATAExplainer() {
  return (
    <section id="sata" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-zinc-800/50">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium mb-4">
          <span>STRIVE PRODUCT</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">SATA — How It Benefits $ASST</h2>
        <p className="text-zinc-400 max-w-2xl">
          SATA is Strive&apos;s Bitcoin bond ETF. It generates management fee revenue for Strive Inc,
          which flows back to fund BTC treasury accumulation — without issuing new common shares.
        </p>
      </div>

      {/* Flow diagram */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8">
        <p className="text-zinc-400 text-sm font-semibold uppercase tracking-widest mb-6">Revenue Flow</p>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-0">
          {[
            { icon: "👤", label: "SATA Investors", sub: "Buy SATA for yield exposure to Bitcoin-related bond issuers" },
            { icon: "📈", label: "AUM Fees", sub: "Strive earns management fees on SATA assets under management" },
            { icon: "🏢", label: "Strive Revenue", sub: "Fees fund operating costs and preferred dividend obligations" },
            { icon: "₿", label: "BTC Treasury", sub: "Surplus capital + preferred equity raises go to buying more BTC" },
            { icon: "📊", label: "$ASST Common", sub: "Common shareholders own the net BTC — no dilution from this process" },
          ].map((step, i) => (
            <div key={i} className="flex md:flex-col items-center gap-2 md:gap-0 flex-1 min-w-0">
              <div className="flex flex-col items-center gap-1 text-center px-2">
                <span className="text-2xl">{step.icon}</span>
                <span className="text-white text-sm font-semibold whitespace-nowrap">{step.label}</span>
                <span className="text-zinc-500 text-xs leading-tight max-w-[120px]">{step.sub}</span>
              </div>
              {i < 4 && (
                <div className="hidden md:flex items-center justify-center w-8 flex-shrink-0 mt-[-20px]">
                  <svg className="text-bitcoin w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Key insights grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            title: "What SATA holds",
            color: "border-amber-500/30",
            icon: "📦",
            points: [
              "Bonds issued by Bitcoin-exposed companies",
              "Captures yield (coupon payments) from those bonds",
              "Distributed to SATA investors as dividends",
              "Strive charges a management fee on AUM",
            ],
          },
          {
            title: "Why it's non-dilutive",
            color: "border-green-500/30",
            icon: "🛡️",
            points: [
              "Preferred equity holders fund BTC purchases — not common shareholders",
              "Preferred stock has a fixed dividend obligation, not equity upside",
              "Common CEBE stays intact or grows as BTC accumulates",
              "\"At flat BTC, preferred-funded accumulation is roughly neutral for common CEBE\"",
            ],
          },
          {
            title: "ASST shareholder benefit",
            color: "border-blue-500/30",
            icon: "💎",
            points: [
              "More BTC per common share over time as accumulation continues",
              "ETF revenue reduces need to raise capital via common shares",
              "Bitcoin appreciation multiplied across growing treasury",
              "Preferred redeemed or converted at fixed terms — upside stays with common",
            ],
          },
        ].map((card) => (
          <div key={card.title} className={`bg-zinc-900 border ${card.color} rounded-2xl p-5`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{card.icon}</span>
              <h3 className="text-white font-semibold">{card.title}</h3>
            </div>
            <ul className="space-y-2">
              {card.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className="text-zinc-600 mt-0.5 flex-shrink-0">›</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-amber-950/30 border border-amber-800/30 rounded-xl">
        <p className="text-amber-300 text-sm">
          <span className="font-semibold">Key insight:</span>{" "}
          SATA and similar Strive products transform investor demand for Bitcoin-adjacent yield into
          operating revenue for Strive — creating a flywheel where product growth → more BTC bought
          → higher ASST intrinsic value → more demand for Strive products.
        </p>
      </div>
    </section>
  );
}
