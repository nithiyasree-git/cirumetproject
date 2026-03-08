'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Leaf, ArrowRight, ClipboardList, Share2, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

import type { AssessmentResult } from '@/lib/types';
import { DEMO_RESULT } from '@/lib/demo-data';
import ScoreGauge from '@/components/ui/ScoreGauge';
import GradeBadge from '@/components/ui/GradeBadge';
import benchmarks from '@/data/benchmarks.json';

const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
};

const fadeIn = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' }
};

export default function DashboardPage() {
    const [result, setResult] = useState<AssessmentResult | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem('circumet_latest_result');
        if (saved) {
            setResult(JSON.parse(saved));
        } else {
            // Fallback to demo data for showcase
            setResult(DEMO_RESULT);
        }
    }, []);

    if (!result) return <div className="min-h-screen pt-32 px-6 flex justify-center"><div className="animate-pulse flex items-center gap-3"><Leaf className="text-green-forest" /> Loading results...</div></div>;

    const b = (benchmarks as any)[result.input.metalType];

    const barData = [
        { name: 'Carbon (kg CO₂)', You: result.carbonScore, Industry: b.carbonBenchmark },
        { name: 'Circularity (%)', You: result.circularityScore, Industry: b.circularityBenchmark }
    ];

    const radarData = [
        { subject: 'Recycled Content', You: result.input.recycledContentPercent, Industry: (benchmarks as any)[result.input.metalType]?.recycledContentPercent || 40, fullMark: 100 },
        { subject: 'EoL Recyclability', You: result.input.endOfLifeRecyclabilityPercent, Industry: 70, fullMark: 100 },
        { subject: 'Waste Diversion', You: result.input.wasteDiversionRatePercent, Industry: 65, fullMark: 100 },
        { subject: 'Renewable Energy', You: result.input.renewableEnergySharePercent, Industry: 25, fullMark: 100 },
        { subject: 'Energy Efficiency', You: result.input.energySource === 'solar' || result.input.energySource === 'wind' || result.input.energySource === 'hydro' ? 90 : 40, Industry: 50, fullMark: 100 },
        { subject: 'Overall Circularity', You: result.circularityScore, Industry: b.circularityBenchmark, fullMark: 100 },
    ];

    const carbonLabelColor = result.carbonScore <= b.carbonBenchmark ? 'green' : (result.carbonScore <= b.carbonBenchmark * 1.2 ? 'copper' : 'red');
    const circLabelColor = result.circularityScore >= b.circularityBenchmark ? 'green' : (result.circularityScore >= b.circularityBenchmark * 0.8 ? 'copper' : 'red');

    return (
        <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-4xl mb-2">Assessment Results</h1>
                    <div className="text-text-secondary flex items-center gap-3 text-sm">
                        <span className="font-mono bg-bg-secondary px-2 py-0.5 rounded text-text-muted">{result.batchId}</span>
                        <span>{new Date(result.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                </div>
                <Link href="/calculator" className="bg-green-forest text-text-inverse px-6 py-2.5 rounded-full font-medium hover:bg-green-deep hover:-translate-y-0.5 transition-all shadow-sm flex items-center gap-2">
                    New Assessment <ArrowRight size={16} />
                </Link>
            </div>

            <motion.div initial="initial" animate="animate" variants={staggerContainer} className="space-y-8">

                {/* Quick Actions (Moved to Top) */}
                <motion.div variants={fadeIn} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link href="/compliance" className="bg-bg-dark text-text-inverse p-5 rounded-xl flex items-center justify-between hover:bg-bg-dark-mid transition-colors group">
                        <div className="flex items-center gap-3">
                            <ClipboardList className="text-green-light group-hover:scale-110 transition-transform" />
                            <span className="font-medium text-sm">View Compliance</span>
                        </div>
                        <ArrowRight size={18} className="text-text-muted group-hover:text-text-inverse group-hover:translate-x-1 transition-all" />
                    </Link>

                    <Link href="/passport" className="bg-bg-dark text-text-inverse p-5 rounded-xl flex items-center justify-between hover:bg-bg-dark-mid transition-colors group">
                        <div className="flex items-center gap-3">
                            <Leaf className="text-copper group-hover:scale-110 transition-transform" />
                            <span className="font-medium text-sm">Material Passport</span>
                        </div>
                        <ArrowRight size={18} className="text-text-muted group-hover:text-text-inverse group-hover:translate-x-1 transition-all" />
                    </Link>

                    <Link href="/simulator" className="bg-bg-surface border border-border p-5 rounded-xl flex items-center justify-between hover:border-green-forest hover:bg-green-pale transition-colors group">
                        <div className="flex items-center gap-3">
                            <Sparkles className="text-green-forest group-hover:scale-110 transition-transform" />
                            <span className="font-medium text-text-primary text-sm">What-If Simulator</span>
                        </div>
                        <ArrowRight size={18} className="text-text-muted group-hover:text-green-forest group-hover:translate-x-1 transition-all" />
                    </Link>

                    <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }} className="bg-bg-surface border border-border p-5 rounded-xl flex items-center justify-between hover:border-copper hover:bg-copper-pale transition-colors group text-left">
                        <div className="flex items-center gap-3">
                            <Share2 className="text-copper group-hover:scale-110 transition-transform" />
                            <span className="font-medium text-text-primary text-sm">Share Results</span>
                        </div>
                        <ArrowRight size={18} className="text-text-muted group-hover:text-copper group-hover:translate-x-1 transition-all" />
                    </button>
                </motion.div>

                {/* Top Score Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    <motion.div variants={fadeIn} className="bg-bg-surface border border-border shadow-card rounded-2xl p-8 flex flex-col items-center text-center">
                        <div className="text-xs font-semibold tracking-widest text-text-muted mb-6">CARBON FOOTPRINT</div>
                        <ScoreGauge
                            value={result.carbonScore}
                            max={b.carbonBenchmark * 2}
                            unit="kg CO₂e/t"
                            color={carbonLabelColor}
                            label={`Industry avg: ${b.carbonBenchmark} kg`}
                        />
                    </motion.div>

                    <motion.div variants={fadeIn} className="bg-bg-surface border border-border shadow-card rounded-2xl p-8 flex flex-col items-center text-center justify-center">
                        <div className="text-xs font-semibold tracking-widest text-text-muted mb-6">SUSTAINABILITY GRADE</div>
                        <GradeBadge grade={result.grade} large />
                        <div className="mt-6 text-sm font-medium text-text-primary">
                            Based on dual-metric assessment for <span className="capitalize">{result.input.metalType}</span>
                        </div>
                        <div className={`mt-2 text-sm ${result.carbonVsBenchmarkPercent <= 0 ? 'text-green-forest' : 'text-copper'}`}>
                            {Math.abs(result.carbonVsBenchmarkPercent)}% {result.carbonVsBenchmarkPercent <= 0 ? 'better' : 'worse'} than industry avg
                        </div>
                    </motion.div>

                    <motion.div variants={fadeIn} className="bg-bg-surface border border-border shadow-card rounded-2xl p-8 flex flex-col items-center text-center">
                        <div className="text-xs font-semibold tracking-widest text-text-muted mb-6">CIRCULARITY SCORE</div>
                        <ScoreGauge
                            value={result.circularityScore}
                            max={100}
                            unit="%"
                            color={circLabelColor}
                            label={`Industry avg: ${b.circularityBenchmark}%`}
                        />
                    </motion.div>
                </div>

                {/* Charts Section */}
                <div className="grid lg:grid-cols-2 gap-6">
                    <motion.div variants={fadeIn} className="bg-bg-surface border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="font-serif text-2xl mb-6">Your Scores vs. Industry Benchmark</h3>
                        <div className="h-[320px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-bg-secondary)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Tooltip cursor={{ fill: 'var(--color-bg-secondary)' }} contentStyle={{ borderRadius: '12px', border: '1px solid var(--color-border)' }} />
                                    <Legend iconType="circle" />
                                    <Bar dataKey="You" fill="var(--color-green-forest)" radius={[4, 4, 0, 0]} maxBarSize={60} />
                                    <Bar dataKey="Industry" fill="var(--color-copper-light)" radius={[4, 4, 0, 0]} maxBarSize={60} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    <motion.div variants={fadeIn} className="bg-bg-surface border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="font-serif text-2xl mb-6">Circularity Profile Breakdown</h3>
                        <div className="h-[320px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                    <PolarGrid stroke="var(--color-bg-secondary)" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar name="You" dataKey="You" stroke="var(--color-green-forest)" fill="var(--color-green-forest)" fillOpacity={0.4} />
                                    <Radar name="Industry Avg" dataKey="Industry" stroke="var(--color-copper)" strokeDasharray="4 4" fill="transparent" />
                                    <Tooltip wrapperStyle={{ outline: 'none' }} contentStyle={{ borderRadius: '12px', border: '1px solid var(--color-border)' }} />
                                    <Legend iconType="circle" />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                {/* Details Table */}
                <motion.div variants={fadeIn} className="bg-bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-border bg-bg-secondary/50">
                        <h3 className="font-serif text-2xl">Input Data Summary</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-bg-secondary/30 text-xs uppercase tracking-wider text-text-muted border-b border-border">
                                    <th className="p-4 font-semibold">Parameter</th>
                                    <th className="p-4 font-semibold">Input Value</th>
                                    <th className="p-4 font-semibold">AI Estimated</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border text-sm">
                                {[
                                    { label: 'Metal Type', val: <span className="capitalize font-medium">{result.input.metalType}</span>, field: 'metalType' },
                                    { label: 'Production Volume', val: `${result.input.productionVolumeTonnes} tonnes`, field: 'productionVolumeTonnes' },
                                    { label: 'Energy Source', val: <span className="capitalize">{result.input.energySource.replace('_', ' ')}</span>, field: 'energySource' },
                                    { label: 'Transport Distance', val: `${result.input.transportDistanceKm} km`, field: 'transportDistanceKm' },
                                    { label: 'Recycled Content', val: `${result.input.recycledContentPercent}%`, field: 'recycledContentPercent' },
                                    { label: 'End-of-Life Recyclability', val: `${result.input.endOfLifeRecyclabilityPercent}%`, field: 'endOfLifeRecyclabilityPercent' },
                                    { label: 'Waste Diversion Rate', val: `${result.input.wasteDiversionRatePercent}%`, field: 'wasteDiversionRatePercent' },
                                    { label: 'Renewable Energy Share', val: `${result.input.renewableEnergySharePercent}%`, field: 'renewableEnergySharePercent' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-bg-secondary/30 transition-colors">
                                        <td className="p-4 text-text-secondary">{row.label}</td>
                                        <td className="p-4 font-medium text-text-primary">{row.val}</td>
                                        <td className="p-4">
                                            {result.input.aiFilledFields?.includes(row.field) ? (
                                                <span className="inline-flex items-center gap-1 bg-copper-pale text-copper px-2 py-0.5 rounded-full text-[11px] font-medium border border-copper/20">
                                                    <Sparkles size={10} /> AI
                                                </span>
                                            ) : (
                                                <span className="text-text-muted text-xs">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

            </motion.div>
        </div>
    );
}
