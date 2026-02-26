'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Leaf, ShieldAlert, ShieldCheck, ShieldOff } from 'lucide-react';

import type { AssessmentResult, ComplianceResult } from '@/lib/types';
import { DEMO_RESULT } from '@/lib/demo-data';
import { runComplianceCheck } from '@/lib/compliance-engine';
import StatusBadge from '@/components/ui/StatusBadge';

const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
};

const fadeIn = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' }
};

export default function CompliancePage() {
    const [result, setResult] = useState<AssessmentResult | null>(null);
    const [compliance, setCompliance] = useState<ComplianceResult | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem('circumet_latest_result');
        const data = saved ? JSON.parse(saved) : DEMO_RESULT;
        setResult(data);
        setCompliance(runComplianceCheck(data));
    }, []);

    if (!result || !compliance) return <div className="min-h-screen pt-32 flex justify-center"><div className="animate-pulse flex gap-3 items-center"><Leaf className="text-green-forest" /> Loading compliance data...</div></div>;

    const getStatusBanner = () => {
        switch (compliance.overallStatus) {
            case 'compliant':
                return { bg: 'bg-[#1E6B1E]', icon: <ShieldCheck size={24} />, text: '✅ All 4 regulations: COMPLIANT' };
            case 'at_risk':
                return { bg: 'bg-copper', icon: <ShieldAlert size={24} />, text: '⚠️ Some regulations require attention' };
            case 'non_compliant':
                return { bg: 'bg-[#B83A2A]', icon: <ShieldOff size={24} />, text: '❌ ACTION REQUIRED: Critical non-compliance' };
        }
    };
    const banner = getStatusBanner();

    const RegulationCard = ({
        title, flag, data, effectiveDate, requirement
    }: {
        title: string; flag: string; data: any; effectiveDate: string; requirement: string;
    }) => {
        const borderColors = {
            compliant: 'border-l-[#1E6B1E]',
            at_risk: 'border-l-copper',
            non_compliant: 'border-l-[#B83A2A]'
        };

        const bgColor = borderColors[data.status as keyof typeof borderColors];

        return (
            <motion.div variants={fadeIn} className={`bg-bg-surface border border-border border-l-[6px] ${bgColor} rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-border text-sm">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">{flag}</span>
                        <h3 className="font-serif text-xl md:text-2xl">{title}</h3>
                    </div>
                    <StatusBadge status={data.status} />
                </div>

                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-sm mt-4">
                    <div>
                        <span className="text-text-muted block mb-1">What it requires:</span>
                        <p className="font-medium text-text-primary">{requirement}</p>
                    </div>
                    <div>
                        <span className="text-text-muted block mb-1">Your status:</span>
                        <p className="font-medium text-text-primary">{data.detail}</p>
                    </div>
                    <div>
                        <span className="text-text-muted block mb-1">Key threshold:</span>
                        <p className="font-mono bg-bg-secondary inline-block px-2 py-0.5 rounded text-text-secondary">{data.threshold}</p>
                    </div>
                    <div>
                        <span className="text-text-muted block mb-1">Effective:</span>
                        <p className="text-text-secondary">{effectiveDate}</p>
                    </div>
                </div>
            </motion.div>
        );
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-6 max-w-4xl mx-auto">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-4xl mb-2">Regulation Compliance Report</h1>
                    <div className="text-text-secondary flex items-center gap-3 text-sm">
                        <span>Based on <span className="capitalize font-medium text-text-primary">{result.input.metalType}</span> assessment</span>
                        <span>·</span>
                        <span className="font-mono bg-bg-secondary px-2 py-0.5 rounded text-text-muted">{result.batchId}</span>
                    </div>
                </div>
                <Link href="/dashboard" className="text-text-secondary hover:text-green-forest font-medium flex items-center gap-1 transition-colors">
                    Back to Dashboard
                </Link>
            </div>

            <motion.div initial="initial" animate="animate" variants={staggerContainer} className="space-y-6">

                {/* Overall Status Banner */}
                <motion.div variants={fadeIn} className={`${banner.bg} text-white rounded-xl p-5 flex items-center gap-4 shadow-md`}>
                    {banner.icon}
                    <span className="font-medium text-lg tracking-wide">{banner.text}</span>
                </motion.div>

                {/* Regulation Cards */}
                <div className="space-y-6">
                    <RegulationCard
                        title="EU Carbon Border Adjustment Mechanism (CBAM)"
                        flag="🇪🇺"
                        data={compliance.cbam}
                        effectiveDate="Active since October 2023"
                        requirement="Carbon footprint must be below 50% of the metal's industry benchmark."
                    />

                    <RegulationCard
                        title="India BEE ESG Reporting"
                        flag="🇮🇳"
                        data={compliance.esgBee}
                        effectiveDate="Mandatory for listed companies from FY2024"
                        requirement="Minimum circularity score of 60% required for basic compliance."
                    />

                    <RegulationCard
                        title="EU Digital Product Passport (DPP)"
                        flag="🇪🇺"
                        data={compliance.euDpp}
                        effectiveDate="EU mandate effective 2026"
                        requirement="Product must demonstrate ≥ 80% end-of-life recyclability."
                    />

                    <RegulationCard
                        title="EU Ecodesign for Sustainable Products (ESPR)"
                        flag="🇪🇺"
                        data={compliance.eprEcodesign}
                        effectiveDate="Phased implementation from 2025"
                        requirement="Producers must show a waste diversion rate of ≥ 75%."
                    />
                </div>

                {/* Export / Actions */}
                <motion.div variants={fadeIn} className="pt-8 border-t border-border flex flex-col items-center text-center">
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 bg-bg-secondary border border-border text-text-primary px-8 py-3 rounded-full font-medium hover:bg-white transition-colors hover:shadow-sm"
                    >
                        <Download size={18} className="text-text-muted" />
                        Download Compliance Summary
                    </button>
                    <p className="text-sm text-text-muted mt-4 max-w-md">
                        Ready for ESG reports, regulatory filings, and procurement submissions.
                    </p>
                </motion.div>

            </motion.div>
        </div>
    );
}
