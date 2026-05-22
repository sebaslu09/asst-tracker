export default function BusinessModel() {
  return (
    <section id="model" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-zinc-800/50">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-xs font-medium mb-4">
          <span>BUSINESS MODEL</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">How Strive Operates</h2>
        <p className="text-zinc-400 max-w-2xl">
          Strive is a debt-free Bitcoin buyer that uses product revenue and preferred equity — not
          leverage or common share dilution — to accumulate BTC for common shareholders.
        </p>
      </div>

      {/* 3 Pillars */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          {
            number: "01",
            title: "ETF & Product Revenue",
            color: "text-amber-400",
            borderColor: "border-amber-500/20",
            description:
              "Strive earns AUM-based management fees from its ETF suite (SATA and others). These fees fund operations and reduce reliance on capital raises.",
            items: [
              "SATA Bitcoin Bond ETF",
              "Other thematic ETFs under development",
              "Wealth management / advisory services",
              "Recurring, predictable revenue stream",
            ],
          },
          {
            number: "02",
            title: "Preferred Equity Raises",
            color: "text-blue-400",
            borderColor: "border-blue-500/20",
            description:
              "Instead of issuing debt or diluting common shareholders, Strive raises capital by issuing preferred stock with fixed dividend obligations.",
            items: [
              "Fixed preferred dividend paid from operating cash",
              "No conversion rights that dilute common shares",
              "Common shareholders retain all BTC upside",
              "~$71M/month raise pace (as of Apr 2026)",
            ],
          },
          {
            number: "03",
            title: "Bitcoin Treasury",
            color: "text-green-400",
            borderColor: "border-green-500/20",
            description:
              "All capital raised flows into BTC purchases. The treasury grows monthly, increasing the intrinsic value (CEBE) of each common share.",
            items: [
              "15,000+ BTC held (May 2026)",
              "Self-custody, no ETF wrapper",
              "Transparent on-chain verification",
              "Compounding BTC per share over time",
            ],
          },
        ].map((pillar) => (
          <div key={pillar.number} className={`bg-zinc-900 border ${pillar.borderColor} rounded-2xl p-5`}>
            <div className="flex items-start justify-between mb-3">
              <span className={`text-4xl font-black opacity-30 ${pillar.color}`}>{pillar.number}</span>
            </div>
            <h3 className={`text-lg font-bold mb-2 ${pillar.color}`}>{pillar.title}</h3>
            <p className="text-zinc-400 text-sm mb-4 leading-relaxed">{pillar.description}</p>
            <ul className="space-y-1.5">
              {pillar.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-zinc-400 text-sm">
                  <span className={`mt-0.5 flex-shrink-0 ${pillar.color}`}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Strive vs MSTR comparison */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8">
        <h3 className="text-white font-semibold mb-4">Strive vs MicroStrategy: Funding Model</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-700">
                <th className="text-left text-zinc-400 font-medium pb-3 pr-4">Characteristic</th>
                <th className="text-left text-green-400 font-medium pb-3 pr-4">Strive ($ASST)</th>
                <th className="text-left text-blue-400 font-medium pb-3">MicroStrategy ($MSTR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {[
                ["Capital structure", "Preferred equity (fixed cost)", "Convertible notes + equity offerings"],
                ["Debt on balance sheet", "Debt-free", "~$7B+ in convertible debt"],
                ["Dilution risk", "Preferred only (no BTC upside)", "Convertible notes → common dilution"],
                ["Revenue model", "ETF/product fees fund operations", "No operating revenue — pure treasury"],
                ["CEBE multiple driver", "Operating leverage + ETF growth", "mNAV premium based on size"],
                ["Leverage risk", "None — no debt covenants", "High — debt maturity risk"],
              ].map(([char, asst, mstr]) => (
                <tr key={char}>
                  <td className="py-3 pr-4 text-zinc-400">{char}</td>
                  <td className="py-3 pr-4 text-zinc-200">{asst}</td>
                  <td className="py-3 text-zinc-400">{mstr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* The flywheel */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-700 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">The Strive Flywheel</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
          {[
            { label: "ETF AUM grows", icon: "📈", color: "text-amber-400" },
            { label: "Fee revenue increases", icon: "💰", color: "text-green-400" },
            { label: "More BTC purchased", icon: "₿", color: "text-bitcoin" },
            { label: "ASST intrinsic value rises", icon: "🚀", color: "text-blue-400" },
          ].map((step, i) => (
            <div key={step.label} className="flex flex-col items-center gap-2 relative">
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-2xl">
                {step.icon}
              </div>
              <span className={`font-medium ${step.color}`}>{step.label}</span>
              {i < 3 && (
                <div className="hidden md:block absolute right-0 top-5 text-zinc-600 text-xl">›</div>
              )}
            </div>
          ))}
        </div>
        <p className="text-zinc-500 text-xs text-center mt-4">
          More investor interest in ASST → more capital raised via preferred → faster BTC accumulation
          → higher CEBE → stronger flywheel
        </p>
      </div>
    </section>
  );
}
