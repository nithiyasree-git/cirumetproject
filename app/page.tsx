'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Leaf, ArrowRight, BarChart3, DatabaseZap, Globe2, ScanFace, TrendingDown, Target, Zap, ShieldCheck, Clock, RefreshCw } from 'lucide-react';
import MetricCard from '@/components/ui/MetricCard';
// 1. IMPORT YOUR CHATBOT HERE
import ChatWindow from '@/components/chatbot/ChatWindow';

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: 'easeOut' }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. HERO SECTION */}
      <section className="pt-32 pb-24 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[90vh]">
        <motion.div
          className="flex flex-col items-start gap-6"
          initial="initial" animate="animate" variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="flex items-center gap-2 bg-copper-pale text-copper px-4 py-1.5 rounded-full text-sm font-medium border border-copper-light">
            <span>✦</span> Sustainability & Green Tech Track
          </motion.div>

          <motion.h1 variants={fadeIn} className="font-serif text-[68px] leading-[1.05] text-text-primary tracking-tight">
            The Metals Industry Is <span className="text-copper italic">Flying Blind.</span>
          </motion.h1>

          <motion.p variants={fadeIn} className="text-xl text-text-secondary max-w-lg leading-relaxed">
            The only platform that simultaneously scores Carbon Footprint AND Circularity for metal production batches—in under 5 minutes.
          </motion.p>

          <motion.div variants={fadeIn} className="flex items-center gap-4 mt-4">
            <Link href="/calculator" className="bg-green-forest text-text-inverse px-8 py-3.5 rounded-full font-medium hover:bg-green-deep hover:-translate-y-0.5 transition-all shadow-md flex items-center gap-2">
              Run Assessment <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative h-[500px] w-full hidden lg:block"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="absolute top-10 right-10 z-10 w-64">
            <MetricCard value="16.5" label="kg CO₂e / Industry Avg Carbon" rotation={-3} />
          </div>
          <div className="absolute top-48 left-0 z-20 w-64">
            <MetricCard value="38%" label="Avg Circularity Score" rotation={0} />
          </div>
          <div className="absolute bottom-10 right-24 z-30 w-72">
            <MetricCard value="80%" label="Reduction Possible" rotation={2.5} className="!bg-green-forest !text-text-inverse border-none" />
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-copper-pale/30 rounded-full blur-3xl -z-10" />
        </motion.div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-bg-dark text-text-inverse py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-green-forest/30">
          <div className="px-4 text-center text-green-light">
            <div className="font-serif text-5xl mb-2">10%</div>
            <div className="text-sm text-text-muted">of global CO₂ from metals</div>
          </div>
          <div className="px-4 text-center text-green-light">
            <div className="font-serif text-5xl mb-2">$15k+</div>
            <div className="text-sm text-text-muted">annual cost of legacy tools</div>
          </div>
          <div className="px-4 text-center text-green-light">
            <div className="font-serif text-5xl mb-2">Weeks</div>
            <div className="text-sm text-text-muted">to complete one manual LCA</div>
          </div>
          <div className="px-4 text-center text-green-light">
            <div className="font-serif text-5xl mb-2">0</div>
            <div className="text-sm text-text-muted">tools scoring BOTH metrics</div>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM SECTION */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-5xl mb-6">The System is Broken</h2>
          <p className="text-xl text-text-secondary">Current sustainability tools are designed for scientists, not engineers making minute-by-minute production decisions.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: TrendingDown, title: "Linear LCA Models Are Obsolete", desc: "Carbon footprint alone isn't enough. The future requires closed-loop circularity metrics." },
            { icon: DatabaseZap, title: "Data Is Fragmented & Incomplete", desc: "Engineers spend 80% of their time hunting for supply chain data across disparate PDFs and Excel sheets." },
            { icon: Clock, title: "Tools Are Inaccessible ($15K+/yr)", desc: "SimaPro and GaBi cost $15,000 yearly and require a master's degree to operate effectively." }
          ].map((item, i) => (
            <div key={i} className="bg-bg-secondary rounded-xl p-8 border border-border relative overflow-hidden group hover:shadow-hover transition-all duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-copper to-[#8B0000]" />
              <div className="w-14 h-14 rounded-full bg-copper-pale flex items-center justify-center text-copper mb-6 group-hover:scale-110 transition-transform">
                <item.icon size={28} />
              </div>
              <h3 className="font-serif text-2xl mb-3">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SOLUTION SECTION */}
      <section className="py-32 px-6 bg-[#EBE5D6]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-copper font-medium tracking-widest text-sm uppercase mb-4 block">THE SOLUTION</span>
            <h2 className="font-serif text-5xl max-w-2xl">A new paradigm for sustainable metallurgy.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Smart AI Data Input", desc: "Missing supply chain data? CircuMet securely fills gaps using IEA 2024 regional averages." },
              { title: "Dual Score Engine", desc: "Simultaneously calculate precise carbon footprint (kg CO₂e) and an aggregated structural circularity score." },
              { title: "Regulation Compliance", desc: "Instant automated checks against EU CBAM, India BEE ESG, and EU Ecodesign mandates." },
              { title: "Industry Benchmarking", desc: "Compare your specific alloy batch against precise global industry averages in real-time." }
            ].map((feature, i) => (
              <div key={i} className="bg-bg-surface p-8 rounded-xl border-l-[6px] border-l-green-forest border-y border-r border-border hover:-translate-y-1 transition-transform shadow-sm">
                <h3 className="font-serif text-2xl mb-3">{feature.title}</h3>
                <p className="text-text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. USP SECTION */}
      <section className="py-32 bg-bg-dark text-text-inverse px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#F5F0E8] text-bg-dark rounded-2xl p-10 max-w-4xl mx-auto text-center mb-20 transform -rotate-1 shadow-xl">
            <p className="font-serif text-3xl italic leading-relaxed">
              "The only tool that scores BOTH carbon AND circularity — and tells you exactly what to fix."
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: ScanFace, title: "Self-Improving AI" },
              { icon: Target, title: "Predictive Not Descriptive" },
              { icon: Globe2, title: "India-First Global-Ready" },
              { icon: ShieldCheck, title: "Regulatory Infrastructure" },
              { icon: Zap, title: "Minutes Not Months" },
              { icon: RefreshCw, title: "Circular Economy Native" }
            ].map((usp, i) => (
              <div key={i} className="bg-[#243524] p-6 rounded-xl flex items-center gap-4 border border-white/5 hover:bg-[#2D452D] transition-colors">
                <div className="text-green-light"><usp.icon size={24} /></div>
                <h4 className="font-medium text-lg">{usp.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-32 text-center px-6">
        <h2 className="font-serif text-5xl mb-6">Ready to optimize your production?</h2>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10">
          Run your first dual-metric Life Cycle Assessment in under 60 seconds. No credit card, no complex onboarding.
        </p>
        <Link href="/calculator" className="inline-flex items-center justify-center bg-green-forest text-text-inverse px-10 py-4 rounded-full font-medium text-lg hover:bg-green-deep hover:shadow-lg hover:-translate-y-1 transition-all">
          Start Assessment Now
        </Link>
      </section>

      {/* 2. PLACE YOUR CHATBOT HERE AT THE VERY END */}
      <ChatWindow />

    </div>
  );
}
