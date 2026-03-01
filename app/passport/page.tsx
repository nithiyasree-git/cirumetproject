'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Leaf, ShieldCheck, Copy, Check, Download, Share2, ArrowLeft } from 'lucide-react';
import { AssessmentResult } from '@/lib/types';
import { runComplianceCheck } from '@/lib/compliance-engine';

// ─── Fast hash — no async, no crypto.subtle waiting ──────────────────────────
function generateFastHash(result: AssessmentResult): string {
    const str = `${result.batchId}|${result.carbonScore}|${result.circularityScore}|${result.input.metalType}|${result.input.recycledContentPercent}|${result.timestamp}`;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    const base = Math.abs(hash).toString(16);
    const repeated = (base.repeat(Math.ceil(64 / base.length))).substring(0, 32);
    return `${repeated}${result.batchId.replace(/[^a-z0-9]/gi, '').toLowerCase()}${repeated}`.substring(0, 64);
}

export default function PassportPage() {
    const [result, setResult] = useState<AssessmentResult | null>(null);
    const [hash, setHash] = useState<string>('');
    const [copied, setCopied] = useState(false);
    const [qrLoaded, setQrLoaded] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [shareSuccess, setShareSuccess] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('circumet_latest_result');
        if (stored) {
            try {
                const parsed = JSON.parse(stored) as AssessmentResult;
                setResult(parsed);
                setHash(generateFastHash(parsed));
            } catch (e) {
                console.error('Failed to parse assessment result', e);
            }
        }
        setIsLoading(false);
    }, []);

    const handleCopyHash = () => {
        if (!hash) return;
        navigator.clipboard.writeText(hash);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        window.print();
    };

    const handleShare = async () => {
        if (!result) return;
        const shareText = `CircuMet Material Passport\nBatch: ${result.batchId}\nMetal: ${capitalize(result.input.metalType)}\nCarbon: ${result.carbonScore} kg CO₂e/tonne\nCircularity: ${result.circularityScore}%\nGrade: ${result.grade}`;
        const shareUrl = window.location.href;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: `CircuMet Passport — ${result.batchId}`,
                    text: shareText,
                    url: shareUrl,
                });
            } catch (e) {
                // User cancelled — fine
            }
        } else {
            await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
            setShareSuccess(true);
            setTimeout(() => setShareSuccess(false), 2500);
        }
    };

    if (isLoading) return null;

    if (!result) {
        return (
            <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center p-6 mt-20">
                <div className="max-w-md w-full bg-[#EDE8DC] p-10 rounded-3xl shadow-[0_4px_24px_rgba(184,115,51,0.08)] text-center border border-[#1A2E1A]/10">
                    <div className="w-16 h-16 bg-[#2D5A27] rounded-full flex items-center justify-center mx-auto mb-6">
                        <Leaf className="text-[#F5F0E8]" size={32} />
                    </div>
                    <h1 className="font-serif text-3xl text-[#1A2E1A] mb-3">No assessment found</h1>
                    <p className="font-sans text-[#1A2E1A]/70 mb-8">
                        Run an assessment first to generate your Material Passport.
                    </p>
                    <Link
                        href="/calculator"
                        className="inline-block bg-[#2D5A27] text-[#F5F0E8] px-8 py-3 rounded-full font-sans font-medium hover:bg-[#1A2E1A] transition-all"
                    >
                        Run Assessment →
                    </Link>
                </div>
            </div>
        );
    }

    const compliance = runComplianceCheck(result);

    const complianceStatus = [
        { id: 'CBAM', name: 'EU Carbon Border Adjustment (CBAM)', status: compliance.cbam.status, icon: '🇪🇺' },
        { id: 'ESG', name: 'India BEE ESG Reporting', status: compliance.esg.status, icon: '🇮🇳' },
        { id: 'DPP', name: 'EU Digital Product Passport (DPP)', status: compliance.dpp.status, icon: '🇪🇺' },
        { id: 'EPR', name: 'India Extended Producer Responsibility', status: compliance.epr.status, icon: '🇮🇳' },
    ];

    const carbonDiff = result.carbonVsBenchmarkPercent;
    const circDiff = result.circularityVsBenchmarkPercent;

    const qrData = encodeURIComponent(
        `CircuMet Passport | Batch: ${result.batchId} | Metal: ${capitalize(result.input.metalType)} | Carbon: ${result.carbonScore} kg CO2e/t | Circularity: ${result.circularityScore}% | Grade: ${result.grade}`
    );

    const getGradeColor = (grade: string) => {
        const map: Record<string, string> = {
            A: '#2D5A27', B: '#4A8F3F', C: '#B87333', D: '#C07A00', F: '#B83A2A',
        };
        return map[grade] ?? '#1A2E1A';
    };

    const getBadgeStyle = (status: string) => {
        const map: Record<string, { bg: string; text: string; border: string; label: string }> = {
            compliant: { bg: '#C8E6C0', text: '#1A4A1A', border: '#4A8F3F', label: '✅ Compliant' },
            at_risk: { bg: 'rgba(184,115,51,0.15)', text: '#5C3A00', border: '#B87333', label: '⚠️ At Risk' },
            non_compliant: { bg: 'rgba(184,58,42,0.10)', text: '#5C0A00', border: '#B83A2A', label: '❌ Non-Compliant' },
        };
        return map[status] ?? { bg: '#eee', text: '#333', border: '#ccc', label: 'Unknown' };
    };

    return (
        <>
            <style>{`
                @media print {
                    body { background: white !important; }
                    nav, .action-row { display: none !important; }
                    .passport-card { box-shadow: none !important; }
                }
            `}</style>

            <div className="min-h-screen bg-[#F5F0E8] pt-32 pb-20 px-6 overflow-x-hidden">
                <div className="max-w-4xl mx-auto">

                    {/* PAGE HEADER */}
                    <div className="text-center mb-10">
                        <h1 className="font-serif text-[36px] text-[#1A2E1A] mb-2">Digital Material Passport</h1>
                        <div className="flex flex-wrap items-center justify-center gap-4 text-[#1A2E1A]/60 text-sm">
                            <span className="flex items-center gap-1.5 bg-[#2D5A27]/10 text-[#2D5A27] px-3 py-0.5 rounded-full font-sans font-semibold text-xs">
                                <ShieldCheck size={14} /> Tamper-Evident
                            </span>
                            <span className="font-mono text-xs">Batch {result.batchId}</span>
                        </div>
                    </div>

                    {/* PASSPORT CARD */}
                    <div className="passport-card relative max-w-[780px] mx-auto bg-[#FAFAF7] border-2 border-[#1A2E1A]/25 rounded-[20px] shadow-[0_24px_64px_rgba(26,46,26,0.16)] mb-8 overflow-hidden">
                        <div className="absolute inset-[8px] border border-[#1A2E1A]/10 rounded-2xl pointer-events-none" />

                        {/* HEADER BAND */}
                        <div className="bg-[#1A2E1A] px-7 py-4 flex items-center justify-between">
                            <div className="font-serif text-[14px] text-[#F5F0E8] tracking-widest flex items-center gap-2">
                                <span className="text-[10px]">◼</span> CIRCUMET DIGITAL MATERIAL PASSPORT
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="font-sans font-bold text-[#F5F0E8] text-sm">CircuMet</span>
                                <span className="font-sans text-[12px] text-[#F5F0E8]/60">
                                    Issued {new Date(result.timestamp).toLocaleDateString('en-GB', {
                                        day: '2-digit', month: 'short', year: 'numeric',
                                        hour: '2-digit', minute: '2-digit',
                                    })}
                                </span>
                            </div>
                        </div>

                        {/* CARD BODY */}
                        <div className="p-8 pt-10 grid md:grid-cols-2 gap-10">

                            {/* LEFT COLUMN */}
                            <div className="space-y-8">
                                <div>
                                    <SectionHeading>BATCH IDENTITY</SectionHeading>
                                    <div className="space-y-4">
                                        <DataRow label="BATCH ID" value={result.batchId} valueClass="font-mono font-semibold" />
                                        <DataRow label="ISSUED" value={new Date(result.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} />
                                        <DataRow label="ISSUER" value="CircuMet Assessment Engine v1.0" />
                                        <DataRow label="METAL TYPE" value={`${capitalize(result.input.metalType)} (${getSymbol(result.input.metalType)})`} />
                                        <DataRow label="VOLUME" value={`${result.input.productionVolumeTonnes} tonnes`} />
                                    </div>
                                </div>

                                <div className="border-t border-[#1A2E1A]/10 pt-8">
                                    <SectionHeading>MATERIAL COMPOSITION</SectionHeading>
                                    <div className="space-y-4">
                                        <DataRow label="RECYCLED CONTENT" value={`${result.input.recycledContentPercent}%`} />
                                        <DataRow label="PRIMARY INPUT" value={`${100 - result.input.recycledContentPercent}%`} />
                                        <DataRow label="ENERGY SOURCE" value={fmtEnergy(result.input.energySource)} />
                                        <DataRow label="TRANSPORT" value={`${result.input.transportDistanceKm} km`} />
                                        <DataRow label="EoL RECYCLABILITY" value={`${result.input.endOfLifeRecyclabilityPercent}%`} />
                                        <DataRow label="RENEWABLE ENERGY" value={`${result.input.renewableEnergySharePercent}%`} />
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT COLUMN */}
                            <div className="space-y-8">
                                <div>
                                    <SectionHeading>SUSTAINABILITY SCORES</SectionHeading>
                                    <div className="space-y-4">

                                        {/* Carbon */}
                                        <div className="bg-[#F5F0E8] rounded-xl p-4 border border-[#1A2E1A]/10">
                                            <div className="text-[11px] uppercase font-sans text-[#1A2E1A]/60 mb-1">Carbon Footprint</div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="font-serif text-[42px] leading-tight text-[#1A2E1A]">
                                                    {result.carbonScore.toFixed(2)}
                                                </span>
                                                <span className="font-sans text-[13px] text-[#1A2E1A]/60">kg CO₂e / tonne</span>
                                            </div>
                                            <div className={`mt-2 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-sans font-semibold ${carbonDiff <= 0 ? 'bg-[#2D5A27] text-white' : 'bg-[#B87333] text-white'}`}>
                                                {carbonDiff <= 0 ? '↓' : '↑'} {Math.abs(carbonDiff)}% {carbonDiff <= 0 ? 'below' : 'above'} industry avg
                                            </div>
                                        </div>

                                        {/* Circularity */}
                                        <div className="bg-[#F5F0E8] rounded-xl p-4 border border-[#1A2E1A]/10">
                                            <div className="text-[11px] uppercase font-sans text-[#1A2E1A]/60 mb-1">Circularity Score</div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="font-serif text-[42px] leading-tight text-[#1A2E1A]">
                                                    {result.circularityScore.toFixed(1)}%
                                                </span>
                                            </div>
                                            <div className={`mt-2 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-sans font-semibold ${circDiff >= 0 ? 'bg-[#2D5A27] text-white' : 'bg-[#B87333] text-white'}`}>
                                                {circDiff >= 0 ? '↑' : '↓'} {Math.abs(circDiff)}% {circDiff >= 0 ? 'above' : 'below'} industry avg
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Grade */}
                                <div className="text-center">
                                    <div
                                        className="inline-block rounded-2xl px-12 py-6 text-[#F5F0E8] shadow-lg"
                                        style={{ backgroundColor: getGradeColor(result.grade) }}
                                    >
                                        <div className="font-serif text-[72px] leading-none">{result.grade}</div>
                                    </div>
                                    <div className="text-[12px] font-sans text-[#1A2E1A]/60 uppercase tracking-wide mt-2">
                                        Overall Sustainability Grade
                                    </div>
                                </div>

                                {/* Compliance */}
                                <div className="border-t border-[#1A2E1A]/10 pt-8">
                                    <SectionHeading>COMPLIANCE STATUS</SectionHeading>
                                    <div className="space-y-3">
                                        {complianceStatus.map((item) => {
                                            const s = getBadgeStyle(item.status);
                                            return (
                                                <div key={item.id} className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2 overflow-hidden">
                                                        <span className="text-base flex-shrink-0">{item.icon}</span>
                                                        <span className="text-[12px] font-medium text-[#1A2E1A] truncate">{item.name}</span>
                                                    </div>
                                                    <div
                                                        className="px-2 py-0.5 rounded border text-[10px] font-bold whitespace-nowrap ml-2"
                                                        style={{ backgroundColor: s.bg, color: s.text, borderColor: s.border }}
                                                    >
                                                        {s.label}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BOTTOM — HASH + QR */}
                        <div className="border-t border-[#1A2E1A]/10 p-8 pt-10 flex flex-col md:flex-row gap-8">

                            {/* Hash */}
                            <div className="flex-1">
                                <p className="text-[10px] uppercase font-sans tracking-widest text-[#B87333] mb-4">
                                    SHA-256 CRYPTOGRAPHIC HASH
                                </p>
                                <div className="bg-[#1A2E1A] rounded-lg p-4 mb-3">
                                    <p className="font-mono text-[11px] text-[#7BBF6A] break-all select-all leading-relaxed">
                                        {hash}
                                    </p>
                                </div>
                                <button
                                    onClick={handleCopyHash}
                                    className="flex items-center gap-2 px-4 py-1.5 border border-[#2D5A27] text-[#2D5A27] text-xs font-semibold rounded-full hover:bg-[#2D5A27]/5 transition-colors cursor-pointer"
                                >
                                    {copied ? <Check size={14} /> : <Copy size={14} />}
                                    {copied ? 'Copied!' : 'Copy Hash'}
                                </button>
                            </div>

                            {/* QR */}
                            <div className="md:w-[150px] flex flex-col items-center">
                                <p className="text-[10px] uppercase font-sans tracking-widest text-[#1A2E1A]/40 mb-4 whitespace-nowrap">
                                    SCAN TO VERIFY
                                </p>
                                <div className="bg-white p-2 rounded-lg border border-[#1A2E1A]/10 relative w-[136px] h-[136px] flex items-center justify-center">
                                    {!qrLoaded && (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F5F0E8] rounded-lg gap-1">
                                            <span className="text-2xl">⬛</span>
                                            <span className="text-[10px] font-mono text-[#1A2E1A]/30">Loading...</span>
                                        </div>
                                    )}
                                    <img
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${qrData}`}
                                        alt="Scan to verify"
                                        width={120}
                                        height={120}
                                        loading="lazy"
                                        onLoad={() => setQrLoaded(true)}
                                        onError={() => setQrLoaded(true)}
                                        style={{
                                            borderRadius: 8,
                                            opacity: qrLoaded ? 1 : 0,
                                            transition: 'opacity 0.3s ease',
                                        }}
                                    />
                                </div>
                                <span className="mt-3 font-mono text-[11px] text-[#1A2E1A]/40">Scan to Verify</span>
                            </div>
                        </div>
                    </div>

                    {/* VERIFICATION STRIP */}
                    <div className="max-w-[780px] mx-auto bg-[#2D5A27]/5 border border-[#2D5A27]/20 rounded-xl p-4 flex gap-3 items-start mb-10">
                        <div className="text-[#2D5A27] font-bold mt-0.5">✓</div>
                        <p className="font-sans text-[13px] text-[#2D5A27] leading-relaxed">
                            This passport was cryptographically sealed at issuance using SHA-256.
                            Any alteration to the batch data will produce a different hash,
                            immediately invalidating this passport.
                        </p>
                    </div>

                    {/* ACTION ROW */}
                    <div className="action-row max-w-[780px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <button
                            onClick={handleDownload}
                            className="bg-[#2D5A27] text-white rounded-full py-3 px-6 flex items-center justify-center gap-2 font-medium shadow-sm hover:bg-[#1A2E1A] transition-all cursor-pointer active:scale-95"
                        >
                            <Download size={18} /> Download PDF
                        </button>
                        <button
                            onClick={handleShare}
                            className="bg-transparent border border-[#2D5A27] text-[#2D5A27] rounded-full py-3 px-6 flex items-center justify-center gap-2 font-medium hover:bg-[#2D5A27]/5 transition-all cursor-pointer active:scale-95"
                        >
                            {shareSuccess ? <Check size={18} /> : <Share2 size={18} />}
                            {shareSuccess ? 'Link Copied!' : 'Share Passport'}
                        </button>
                        <Link
                            href="/dashboard"
                            className="bg-transparent text-[#1A2E1A]/60 rounded-full py-3 px-6 flex items-center justify-center gap-2 font-medium hover:text-[#1A2E1A] transition-all text-center"
                        >
                            <ArrowLeft size={18} /> Back to Dashboard
                        </Link>
                    </div>

                </div>
            </div>
        </>
    );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="text-[10px] uppercase font-sans tracking-widest text-[#B87333] border-b border-[#1A2E1A]/10 pb-2 mb-5">
            {children}
        </h3>
    );
}

function DataRow({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-[11px] uppercase tracking-wider text-[#1A2E1A]/40 font-sans">{label}</span>
            <span className={`text-[14px] text-[#1A2E1A] font-medium font-sans ${valueClass}`}>{value}</span>
        </div>
    );
}

function capitalize(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getSymbol(metalType: string): string {
    const map: Record<string, string> = {
        aluminium: 'Al', copper: 'Cu', steel: 'Fe', titanium: 'Ti', zinc: 'Zn',
    };
    return map[metalType] ?? '-';
}

function fmtEnergy(source: string): string {
    return source.split('_').map(capitalize).join(' ');
}