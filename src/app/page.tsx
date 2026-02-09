import { scenarios } from "@/data/scenarios";
import ScenarioCard from "@/components/ScenarioCard";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-[#2a2a3e] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            <span className="text-indigo-400">Negotiate</span>AI
          </Link>
          <div className="flex gap-6 text-sm text-[#94a3b8]">
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <a href="https://haggle-kappa.vercel.app" target="_blank" rel="noopener" className="hover:text-indigo-400 transition-colors">
              Haggle →
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6 animate-fade-in-up opacity-0">
            Free Negotiation Simulator
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-up opacity-0 stagger-1">
            Practice any negotiation.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Win every time.
            </span>
          </h1>
          <p className="text-lg text-[#94a3b8] mb-8 max-w-xl mx-auto leading-relaxed animate-fade-in-up opacity-0 stagger-2">
            Salary talks. Rent increases. Car deals. Medical bills. Practice against realistic opponents and get scored on your technique.
          </p>
          <a
            href="#scenarios"
            className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors animate-fade-in-up opacity-0 stagger-3"
          >
            Start Practicing
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-16 border-t border-[#2a2a3e]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Pick a scenario", desc: "Choose from salary, rent, bills, cars, freelance rates, or medical bills." },
              { step: "02", title: "Negotiate", desc: "Chat with a realistic opponent. Choose your responses at each decision point." },
              { step: "03", title: "Get scored", desc: "Receive a detailed scorecard with your grade, savings, and tips to improve." },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-black text-indigo-500/20 mb-2">{item.step}</div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section id="scenarios" className="px-6 py-16 border-t border-[#2a2a3e]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-4">Choose Your Challenge</h2>
          <p className="text-center text-[#94a3b8] mb-12">Each scenario is fully playable with branching dialogue and multiple outcomes.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarios.map((s, i) => (
              <ScenarioCard
                key={s.id}
                id={s.id}
                icon={s.icon}
                title={s.title}
                subtitle={s.subtitle}
                difficulty={s.difficulty}
                estimatedMinutes={s.estimatedMinutes}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 border-t border-[#2a2a3e]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Want AI to negotiate your bills FOR you?</h2>
          <p className="text-[#94a3b8] mb-8">
            Haggle uses AI to automatically negotiate lower rates on your cable, internet, phone, and insurance bills.
          </p>
          <a
            href="https://haggle-kappa.vercel.app"
            target="_blank"
            rel="noopener"
            className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all animate-pulse-glow"
          >
            Try Haggle — It&apos;s Free →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a3e] px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#94a3b8]">
          <div><span className="text-indigo-400 font-bold">Negotiate</span>AI</div>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <a href="https://haggle-kappa.vercel.app" target="_blank" rel="noopener" className="hover:text-white transition-colors">Haggle</a>
          </div>
          <div>© 2025 NegotiateAI</div>
        </div>
      </footer>
    </main>
  );
}
