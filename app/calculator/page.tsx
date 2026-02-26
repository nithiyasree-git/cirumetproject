'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Hexagon, Zap, Shield, Sparkles, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

import type { MetalType, EnergySource, MetalBatch } from '@/lib/types';
import { aiFillBatch } from '@/lib/ai-fill';
import { runAssessment } from '@/lib/lca-engine';

const METALS: { id: MetalType; label: string; icon: React.ReactNode }[] = [
    { id: 'aluminium', label: 'Aluminium', icon: <Hexagon size={24} /> },
    { id: 'copper', label: 'Copper', icon: <Zap size={24} /> },
    { id: 'steel', label: 'Steel', icon: <Shield size={24} /> },
    { id: 'titanium', label: 'Titanium', icon: <Sparkles size={24} /> },
    { id: 'zinc', label: 'Zinc', icon: <Hexagon size={24} /> },
];

const ENERGY_SOURCES: { id: EnergySource; label: string }[] = [
    { id: 'coal', label: 'Coal' },
    { id: 'gas', label: 'Gas' },
    { id: 'grid_mix', label: 'Grid Mix' },
    { id: 'hydro', label: 'Hydro' },
    { id: 'solar', label: 'Solar' },
    { id: 'wind', label: 'Wind' },
];

export default function CalculatorPage() {
    const router = useRouter();

    const [metalType, setMetalType] = useState<MetalType | null>(null);
    const [batch, setBatch] = useState<Partial<MetalBatch>>({});
    const [aiFilledFields, setAiFilledFields] = useState<string[]>([]);
    const [showAdvanced, setShowAdvanced] = useState(false);

    // Auto-fill when metal type changes
    useEffect(() => {
        if (metalType) {
            const { filled, aiFilledFields: newAiFields } = aiFillBatch(metalType, {});
            setBatch(filled);
            setAiFilledFields(newAiFields);
        }
    }, [metalType]);

    const handleManualEdit = (field: keyof MetalBatch, value: any) => {
        setBatch(prev => ({ ...prev, [field]: value }));
        setAiFilledFields(prev => prev.filter(f => f !== field));
    };

    const isAiFilled = (field: keyof MetalBatch) => aiFilledFields.includes(field);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!metalType || !batch.productionVolumeTonnes) return;

        // We know batch is fully populated by aiFillBatch initially
        const result = runAssessment(batch as MetalBatch);
        localStorage.setItem('circumet_latest_result', JSON.stringify(result));
        router.push('/dashboard');
    };

    // Helper for rendering input wrapper with AI badge
    const FieldWrapper = ({
        label, field, children
    }: {
        label: string, field: keyof MetalBatch, children: React.ReactNode
    }) => {
        const isAi = isAiFilled(field);
        return (
            <div className={`p-4 rounded-xl border transition-colors ${isAi ? 'bg-copper-pale border-copper' : 'bg-bg-surface border-border'
                }`}>
                <div className="flex justify-between items-center mb-3">
                    <label className="font-medium text-sm text-text-primary">{label}</label>
                    {isAi && (
                        <span className="text-[11px] font-medium text-copper flex items-center gap-1 bg-white/50 px-2 py-0.5 rounded-full border border-copper/20">
                            <Sparkles size={12} /> AI Estimated
                        </span>
                    )}
                </div>
                {children}
            </div>
        );
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="font-serif text-4xl mb-3">New LCA Assessment</h1>
                    <p className="text-text-secondary flex items-center justify-center gap-2">
                        <span className="bg-copper-pale text-copper px-3 py-1 rounded-full text-xs font-medium border border-copper-light">
                            ✦ AI-Assisted Mode
                        </span>
                        Fill what you know. We'll benchmark the rest.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Metal Selector */}
                    <div>
                        <label className="block text-sm font-medium mb-3">Select Primary Metal</label>
                        <div className="grid grid-cols-5 gap-3">
                            {METALS.map(m => {
                                const isSelected = metalType === m.id;
                                return (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => setMetalType(m.id)}
                                        className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all h-24 ${isSelected
                                                ? 'border-green-forest bg-green-pale shadow-sm'
                                                : 'border-border bg-bg-surface hover:border-green-light hover:bg-[#F2F7F2]'
                                            }`}
                                    >
                                        <div className={`mb-2 ${isSelected ? 'text-green-forest' : 'text-text-muted'}`}>
                                            {m.icon}
                                        </div>
                                        <span className={`text-xs font-medium ${isSelected ? 'text-green-deep' : 'text-text-secondary'}`}>
                                            {m.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {!metalType && (
                        <div className="text-center py-12 px-6 border border-dashed border-border rounded-xl text-text-muted">
                            Select a metal type to begin your assessment
                        </div>
                    )}

                    {metalType && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            {aiFilledFields.length > 0 && (
                                <div className="bg-copper-pale border border-copper-light rounded-lg p-3 flex items-start gap-3 text-sm text-copper">
                                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                                    <p>
                                        <strong>CircuMet AI</strong> estimated {aiFilledFields.length} field(s) using {METALS.find(m => m.id === metalType)?.label} IEA 2024 benchmarks. Edit them if you have exact data.
                                    </p>
                                </div>
                            )}

                            <div className="grid md:grid-cols-2 gap-4">
                                <FieldWrapper label="Recycled Content" field="recycledContentPercent">
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="range" min="0" max="100"
                                            value={batch.recycledContentPercent || 0}
                                            onChange={(e) => handleManualEdit('recycledContentPercent', Number(e.target.value))}
                                            className="flex-1 accent-green-forest"
                                        />
                                        <span className="font-mono text-sm font-medium w-12 text-right">{batch.recycledContentPercent}%</span>
                                    </div>
                                </FieldWrapper>

                                <FieldWrapper label="Energy Source" field="energySource">
                                    <div className="grid grid-cols-3 gap-1.5">
                                        {ENERGY_SOURCES.map(src => (
                                            <button
                                                key={src.id} type="button"
                                                onClick={() => handleManualEdit('energySource', src.id)}
                                                className={`text-[11px] py-1.5 rounded-md font-medium transition-colors ${batch.energySource === src.id
                                                        ? 'bg-green-forest text-white'
                                                        : 'bg-white border border-border text-text-secondary hover:bg-bg-secondary'
                                                    }`}
                                            >
                                                {src.label}
                                            </button>
                                        ))}
                                    </div>
                                </FieldWrapper>

                                <FieldWrapper label="Transport Distance" field="transportDistanceKm">
                                    <div className="relative">
                                        <input
                                            type="number" min="0"
                                            value={batch.transportDistanceKm || ''}
                                            onChange={(e) => handleManualEdit('transportDistanceKm', Number(e.target.value))}
                                            className="w-full bg-white border border-border rounded-md pl-3 pr-12 py-2 text-sm focus:outline-none focus:border-green-forest focus:ring-1 focus:ring-green-forest"
                                        />
                                        <span className="absolute right-3 top-2 text-sm text-text-muted">km</span>
                                    </div>
                                </FieldWrapper>

                                <FieldWrapper label="Production Volume" field="productionVolumeTonnes">
                                    <div className="relative">
                                        <input
                                            type="number" min="1"
                                            value={batch.productionVolumeTonnes || ''}
                                            onChange={(e) => handleManualEdit('productionVolumeTonnes', Number(e.target.value))}
                                            className="w-full bg-white border border-border rounded-md pl-3 pr-16 py-2 text-sm focus:outline-none focus:border-green-forest focus:ring-1 focus:ring-green-forest"
                                        />
                                        <span className="absolute right-3 top-2 text-sm text-text-muted">tonnes</span>
                                    </div>
                                </FieldWrapper>
                            </div>

                            {/* Advanced Settings Toggle */}
                            <div className="border border-border rounded-xl bg-bg-surface overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => setShowAdvanced(!showAdvanced)}
                                    className="w-full px-5 py-4 flex items-center justify-between text-sm font-medium hover:bg-bg-secondary transition-colors"
                                >
                                    Advanced Circularity Inputs
                                    {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>

                                {showAdvanced && (
                                    <div className="p-5 border-t border-border grid md:grid-cols-2 gap-4 bg-white">
                                        <FieldWrapper label="End-of-Life Recyclability" field="endOfLifeRecyclabilityPercent">
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="range" min="0" max="100"
                                                    value={batch.endOfLifeRecyclabilityPercent || 0}
                                                    onChange={(e) => handleManualEdit('endOfLifeRecyclabilityPercent', Number(e.target.value))}
                                                    className="flex-1 accent-green-forest"
                                                />
                                                <span className="font-mono text-sm font-medium w-12 text-right">{batch.endOfLifeRecyclabilityPercent}%</span>
                                            </div>
                                        </FieldWrapper>

                                        <FieldWrapper label="Waste Diversion Rate" field="wasteDiversionRatePercent">
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="range" min="0" max="100"
                                                    value={batch.wasteDiversionRatePercent || 0}
                                                    onChange={(e) => handleManualEdit('wasteDiversionRatePercent', Number(e.target.value))}
                                                    className="flex-1 accent-green-forest"
                                                />
                                                <span className="font-mono text-sm font-medium w-12 text-right">{batch.wasteDiversionRatePercent}%</span>
                                            </div>
                                        </FieldWrapper>

                                        <FieldWrapper label="Renewable Energy Share" field="renewableEnergySharePercent">
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="range" min="0" max="100"
                                                    value={batch.renewableEnergySharePercent || 0}
                                                    onChange={(e) => handleManualEdit('renewableEnergySharePercent', Number(e.target.value))}
                                                    className="flex-1 accent-green-forest"
                                                />
                                                <span className="font-mono text-sm font-medium w-12 text-right">{batch.renewableEnergySharePercent}%</span>
                                            </div>
                                        </FieldWrapper>
                                    </div>
                                )}
                            </div>

                            <div className="pt-4 text-center">
                                <button
                                    type="submit"
                                    className="w-full md:w-auto bg-green-forest text-text-inverse px-10 py-4 rounded-full font-medium text-lg hover:bg-green-deep hover:shadow-lg hover:-translate-y-1 transition-all"
                                >
                                    Calculate Carbon + Circularity Scores →
                                </button>
                                <div className="text-xs text-text-muted mt-3">
                                    &lt; 1 second · Powered by IEA + ecoinvent · No data stored on servers
                                </div>
                            </div>
                        </motion.div>
                    )}

                </form>
            </div>
        </div>
    );
}
