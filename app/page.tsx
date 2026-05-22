import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import SATAExplainer from "@/components/SATAExplainer";
import BusinessModel from "@/components/BusinessModel";

// Client-heavy components loaded dynamically to avoid SSR issues
const LiveDashboard = dynamic(() => import("@/components/LiveDashboard"), {
  ssr: false,
  loading: () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16">
      <div className="h-8 w-64 bg-zinc-800 rounded animate-pulse mb-4" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 h-24 animate-pulse" />
        ))}
      </div>
    </div>
  ),
});

const CEBESlider = dynamic(() => import("@/components/CEBESlider"), { ssr: false });

const ProjectionChart = dynamic(() => import("@/components/ProjectionChart"), {
  ssr: false,
  loading: () => (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-zinc-800/50">
      <div className="h-8 w-72 bg-zinc-800 rounded animate-pulse mb-4" />
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl h-96 animate-pulse" />
    </section>
  ),
});

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <section id="dashboard">
        <LiveDashboard />
      </section>

      <section id="calculator">
        <CEBESlider />
      </section>

      <section id="projection">
        <ProjectionChart />
      </section>

      <SATAExplainer />
      <BusinessModel />

      <footer className="border-t border-zinc-800 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-zinc-600">
          <div>
            <p className="text-zinc-400 font-semibold mb-1">ASST Tracker</p>
            <p>For informational purposes only. Not financial advice. Do your own research.</p>
          </div>
          <div className="text-right space-y-1">
            <p>BTC price: CoinGecko API · ASST price: Yahoo Finance</p>
            <p>CEBE methodology: @AdamBLiv on X</p>
            <p>Fundamentals: Strive Inc public filings</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
