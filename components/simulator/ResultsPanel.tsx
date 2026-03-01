
import React, { useMemo } from 'react';
import {
    TrendingDown,
    Sparkles,
    DollarSign,
    Clock,
    Activity,
    BarChart3,
    Leaf,
    Zap,
    Globe,
    Download
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { CalculationResults } from '@/lib/simulator/calculations';
import { CURRENCY_SYMBOL, ENERGY_MULT, TRANSPORT_EF } from '@/lib/simulator/constants';
import styles from './Simulator.module.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

interface ResultsPanelProps {
    results: CalculationResults;
    state?: any;
    onDownload?: () => void;
}

export default function ResultsPanel({ results, state, onDownload }: ResultsPanelProps) {
    if (!results) return null;

    const carbonSavedPct = Math.round((Math.max(0, results.baseline - results.totalCarbon) / results.baseline) * 100) || 0;

    const barData = {
        labels: ['Baseline (Virgin)', 'Current Scenario'],
        datasets: [
            {
                label: 'Carbon Footprint (kg CO₂e)',
                data: [results.baseline, results.totalCarbon],
                backgroundColor: [
                    'rgba(113, 128, 147, 0.2)',
                    'rgba(82, 183, 136, 0.4)'
                ],
                borderColor: [
                    '#718093',
                    '#52b788'
                ],
                borderWidth: 2,
                borderRadius: 8,
                barThickness: 60,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(26, 58, 42, 0.9)',
                padding: 12,
                titleFont: { size: 14, weight: 'bold' as const },
                cornerRadius: 10,
                displayColors: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(26, 58, 42, 0.05)' }
            },
            x: {
                grid: { display: false }
            }
        }
    };

    const aiRecommendation = useMemo(() => {
        if (results.circularity > 80 && carbonSavedPct > 50) {
            return {
                title: "Sustainability Leader",
                text: "Your current configuration exceeds industry benchmarks. This setup is ideal for ESG reporting.",
                icon: <Sparkles className="text-yellow-500" size={20} />
            };
        }
        return {
            title: "Optimized Performance",
            text: "Your scenario shows a healthy balance between cost and environmental impact.",
            icon: <Globe className="text-teal-500" size={20} />
        };
    }, [results, carbonSavedPct]);

    // Calculate circularity breakdown for pie chart
    const circularityBreakdown = useMemo(() => {
        if (!state) return null;

        const rc = state.recycled / 100;
        
        const recycledScore = Math.max(0, rc * 70);
        const transportScore = Math.max(0, (1 - (TRANSPORT_EF[state.transport] || 0.1) / 0.5) * 15);
        const energyScore = Math.max(0, (1 - (ENERGY_MULT[state.energy] || 1.0) / 1.35) * 15);
        
        return {
            recycledScore: Math.round(recycledScore),
            transportScore: Math.round(transportScore),
            energyScore: Math.round(energyScore),
            total: Math.min(100, Math.round(recycledScore + transportScore + energyScore))
        };
    }, [state]);

    const pieData = circularityBreakdown ? {
        labels: [
            `Recycled Content\n${circularityBreakdown.recycledScore}%`,
            `Transport Method\n${circularityBreakdown.transportScore}%`,
            `Energy Source\n${circularityBreakdown.energyScore}%`
        ],
        datasets: [
            {
                label: 'Circularity Score Breakdown',
                data: [
                    circularityBreakdown.recycledScore,
                    circularityBreakdown.transportScore,
                    circularityBreakdown.energyScore
                ],
                backgroundColor: [
                    'rgba(82, 183, 136, 0.8)',
                    'rgba(221, 161, 94, 0.8)',
                    'rgba(181, 161, 197, 0.8)'
                ],
                borderColor: [
                    '#52b788',
                    '#dda15e',
                    '#b5a1c5'
                ],
                borderWidth: 2,
                borderRadius: 8
            }
        ]
    } : null;

    const pieOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    font: { size: 12, weight: 'bold' as const },
                    color: '#1a2e1e',
                    padding: 15,
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(26, 58, 42, 0.9)',
                padding: 12,
                titleFont: { size: 14, weight: 'bold' as const },
                bodyFont: { size: 13 },
                cornerRadius: 10,
                displayColors: true,
                callbacks: {
                    label: function(context: any) {
                        return ` Score: ${context.parsed} points`;
                    }
                }
            }
        },
        maintainAspectRatio: true
    };

    return (
        <div className={styles.resultsPanel}>
            <div className={styles.resultsSticky}>
                <div className={styles.resultsHeader}>
                    <Activity size={18} className={styles.pulseDot} />
                    <h3>Live Impact Analysis</h3>
                </div>

                <div className={styles.scoreGrid}>
                    <div className={`${styles.scoreCard} ${styles.carbonCard}`}>
                        <div className={styles.scoreIcon}><TrendingDown size={20} /></div>
                        <span className={styles.scoreLabel}>Total Carbon</span>
                        <div className={styles.scoreVal}>
                            {results.totalCarbon.toLocaleString()}
                            <span className={styles.scoreUnit}>kg CO₂e</span>
                        </div>
                        <div className={`${styles.scoreChange} ${carbonSavedPct > 0 ? styles.pos : ''}`}>
                            {carbonSavedPct > 0 ? `↓ ${carbonSavedPct}% vs baseline` : 'Baseline Level'}
                        </div>
                        <div className={styles.scoreGauge} style={{ '--gauge-w': `${100 - carbonSavedPct}%` } as React.CSSProperties}></div>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.circCard}`}>
                        <div className={styles.scoreIcon}><Sparkles size={20} /></div>
                        <span className={styles.scoreLabel}>Circularity</span>
                        <div className={styles.scoreVal}>
                            {results.circularity}
                            <span className={styles.scoreUnit}>/ 100</span>
                        </div>
                        <svg className={styles.circularityRing} viewBox="0 0 36 36">
                            <path className={styles.ringBg} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className={styles.ringFill}
                                strokeDasharray={`${results.circularity}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                        </svg>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.costCard}`}>
                        <div className={styles.scoreIcon}><DollarSign size={20} /></div>
                        <span className={styles.scoreLabel}>Est. Cost</span>
                        <div className={styles.scoreVal}>
                            {CURRENCY_SYMBOL}{results.totalCost.toLocaleString()}
                        </div>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.paybackCard}`}>
                        <div className={styles.scoreIcon}><Clock size={20} /></div>
                        <span className={styles.scoreLabel}>Payback</span>
                        <div className={styles.scoreVal}>
                            {results.payback}
                            <span className={styles.scoreUnit}>Months</span>
                        </div>
                    </div>
                </div>

                <div className={styles.inputCard} style={{ padding: '20px' }}>
                    <div className="flex items-center gap-3 mb-4">
                        <BarChart3 size={18} className="text-green-600" />
                        <h4 className="font-bold text-green-900">Scenario Comparison</h4>
                    </div>
                    <div className="h-[200px]">
                        <Bar data={barData} options={barOptions} />
                    </div>
                </div>

                {pieData && (
                    <div className={styles.inputCard} style={{ padding: '20px' }}>
                        <div className="flex items-center gap-3 mb-4">
                            <Leaf size={18} className="text-green-600" />
                            <h4 className="font-bold text-green-900">Circularity Score Breakdown</h4>
                        </div>
                        <div className="h-[250px]">
                            <Pie data={pieData} options={pieOptions} />
                        </div>
                        <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                            <div style={{ padding: '12px', background: 'rgba(82, 183, 136, 0.08)', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(82, 183, 136, 0.2)' }}>
                                <div style={{ fontSize: '0.8rem', color: '#7a9680', fontWeight: '600', marginBottom: '4px' }}>Recycled Content</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#52b788' }}>{circularityBreakdown.recycledScore}</div>
                                <div style={{ fontSize: '0.75rem', color: '#7a9680', marginTop: '4px' }}>points</div>
                            </div>
                            <div style={{ padding: '12px', background: 'rgba(221, 161, 94, 0.08)', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(221, 161, 94, 0.2)' }}>
                                <div style={{ fontSize: '0.8rem', color: '#7a9680', fontWeight: '600', marginBottom: '4px' }}>Transport Method</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#dda15e' }}>{circularityBreakdown.transportScore}</div>
                                <div style={{ fontSize: '0.75rem', color: '#7a9680', marginTop: '4px' }}>points</div>
                            </div>
                            <div style={{ padding: '12px', background: 'rgba(181, 161, 197, 0.08)', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(181, 161, 197, 0.2)' }}>
                                <div style={{ fontSize: '0.8rem', color: '#7a9680', fontWeight: '600', marginBottom: '4px' }}>Energy Source</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#b5a1c5' }}>{circularityBreakdown.energyScore}</div>
                                <div style={{ fontSize: '0.75rem', color: '#7a9680', marginTop: '4px' }}>points</div>
                            </div>
                        </div>
                    </div>
                )}

                <div className={styles.inputCard} style={{ borderLeft: '4px solid var(--green-bright)' }}>
                    <div className="flex items-start gap-4">
                        <div className="mt-1">{aiRecommendation.icon}</div>
                        <div>
                            <h4 className="font-bold text-slate-900 text-sm mb-1">{aiRecommendation.title}</h4>
                            <p className="text-slate-600 text-xs leading-relaxed">{aiRecommendation.text}</p>
                        </div>
                    </div>
                </div>

                {onDownload && (
                    <button onClick={onDownload} className={styles.reportButton}>
                        <Download size={18} />
                        Download Report
                    </button>
                )}
            </div>
        </div>
    );
}
