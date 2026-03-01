
"use client";
import React, { useEffect, useRef } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    DoughnutController,
    BarController,
    ChartConfiguration
} from 'chart.js';
import {
    BASE_DEFAULTS,
    ENERGY_MULT,
    TRANSPORT_EF,
    SUPPLIER_DIST,
    CURRENCY_SYMBOL,
    LOCALE
} from '@/lib/simulator/constants';
import {
    LineChart,
    Cloud,
    Weight,
    Recycle,
    IndianRupee,
    Vault,
    CalendarCheck,
    Lightbulb,
    FileDown,
    ChartBar,
    ChartPie
} from 'lucide-react';
import styles from './Simulator.module.css';

// Register Chart.js components
if (typeof window !== 'undefined') {
    ChartJS.register(
        CategoryScale,
        LinearScale,
        BarElement,
        Title,
        Tooltip,
        Legend,
        ArcElement,
        DoughnutController,
        BarController
    );
}

// Hook to get previous value for animating deltas
function usePrevious<T>(value: T): T | undefined {
    const ref = useRef<T>(undefined);
    useEffect(() => {
        ref.current = value;
    }, [value]);
    return ref.current;
}

interface ResultsPanelProps {
    state: any;
    results: any;
}

export default function ResultsPanel({ state, results }: ResultsPanelProps) {
    const compChartRef = useRef<HTMLCanvasElement>(null);
    const circChartRef = useRef<HTMLCanvasElement>(null);
    const prevResults = usePrevious(results);
    const compChartInstance = useRef<ChartJS | null>(null);
    const circChartInstance = useRef<ChartJS | null>(null);

    // AI Recommendation logic
    const getRecommendations = () => {
        if (!results) return "";
        const ud = BASE_DEFAULTS[state.metal] || BASE_DEFAULTS.aluminum;
        const tips: string[] = [];
        if (state.recycled < 60) {
            tips.push(`Increasing recycled content to 60%+ could cut your carbon by up to ${Math.round((ud.virgin - ud.recycled) * 0.4).toLocaleString()} kg CO₂e/tonne.`);
        }
        if (state.energy !== 'renewable') {
            tips.push(`Switching to renewable energy would cut production emissions by up to 50%.`);
        }
        if (state.transport === 'air' || state.transport === 'truck') {
            const trEfTruck = TRANSPORT_EF.truck || 0.1;
            const trEfRail = TRANSPORT_EF.rail || 0.03;
            tips.push(`Switching to rail or sea freight reduces transport emissions — up to ${Math.round((trEfTruck - trEfRail) * state.distance)} kg CO₂e/tonne saved.`);
        }
        if (state.supplier === 'international') {
            const distInt = SUPPLIER_DIST.international || 2000;
            const distLoc = SUPPLIER_DIST.local || 50;
            const trEf = TRANSPORT_EF[state.transport] || 0.1;
            tips.push(`Using a regional or local supplier would cut transport emissions by ~${Math.round((distInt - distLoc) * trEf).toLocaleString()} kg CO₂e/tonne.`);
        }
        if (tips.length === 0) {
            tips.push(`Great scenario! Your circular choices score ${results.circularity}% circularity. Try the carbon price slider to model financial payback under different regulatory environments.`);
        }
        return tips[0];
    };

    // Calculate changes
    const getChange = (curr: number, prev: number | undefined, lowerBetter: boolean) => {
        if (prev === undefined || prev === null) return null;
        const diff = curr - prev;
        if (diff === 0) return null;
        const better = lowerBetter ? diff < 0 : diff > 0;
        const arrow = diff > 0 ? '▲' : '▼';
        return (
            <div className={`${styles.scoreChange} ${better ? styles.pos : styles.neg}`}>
                {arrow} {Math.abs(diff).toLocaleString()}
            </div>
        );
    };

    const CHART_FONT = 'Outfit';

    // Chart logic
    useEffect(() => {
        if (!results || typeof window === 'undefined' || !compChartRef.current || !circChartRef.current) return;

        ChartJS.defaults.font.family = CHART_FONT;
        ChartJS.defaults.color = '#7a9680';

        // Destroy previous charts if they exist
        if (compChartInstance.current) compChartInstance.current.destroy();
        if (circChartInstance.current) circChartInstance.current.destroy();

        // 1. Comparison Chart
        const compCtx = compChartRef.current.getContext('2d');
        if (compCtx) {
            compChartInstance.current = new ChartJS(compCtx, {
                type: 'bar',
                data: {
                    labels: ['Industry Baseline', 'Your Scenario'],
                    datasets: [{
                        data: [results.baseline, results.carbonPerTonne],
                        backgroundColor: ['rgba(197,48,48,0.65)', 'rgba(82,183,136,0.75)'],
                        borderColor: ['#c53030', '#2d6a4f'],
                        borderWidth: 2,
                        borderRadius: 10,
                    }] as any
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: { duration: 700, easing: 'easeOutCubic' },
                    plugins: {
                        legend: { display: false },
                        tooltip: { callbacks: { label: (ctx: any) => ` ${ctx.parsed.y.toLocaleString()} kg CO₂e/tonne` } }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(122,150,128,0.1)' },
                            ticks: { callback: (v: any) => v.toLocaleString(), font: { family: CHART_FONT, size: 10 } }
                        },
                        x: {
                            grid: { display: false },
                            ticks: { font: { family: CHART_FONT, size: 11, weight: '600' } }
                        }
                    }
                }
            } as ChartConfiguration);
        }

        // 2. Circularity Chart
        const circCtx = circChartRef.current.getContext('2d');
        if (circCtx) {
            const recycled = state.recycled;
            const virgin = 100 - recycled;
            const enEf = ENERGY_MULT[state.energy] || 1.0;
            const energyShare = Math.round((1 - enEf / 1.35) * 25);
            const donutData = [recycled, Math.max(0, virgin - energyShare), energyShare];

            circChartInstance.current = new ChartJS(circCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Recycled Content', 'Virgin Material', 'Clean Energy Offset'],
                    datasets: [{
                        data: donutData,
                        backgroundColor: ['#52b788', '#dda15e', '#b5a1c5'],
                        borderColor: 'rgba(255,254,240,0.5)',
                        borderWidth: 3,
                        hoverOffset: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: { duration: 700 },
                    cutout: '65%',
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                font: { family: CHART_FONT, size: 10 },
                                boxWidth: 12,
                                padding: 10,
                                color: '#3d5a45'
                            }
                        },
                        tooltip: { callbacks: { label: (ctx: any) => ` ${ctx.parsed}%` } }
                    }
                }
            } as ChartConfiguration);
        }

        return () => {
            if (compChartInstance.current) compChartInstance.current.destroy();
            if (circChartInstance.current) circChartInstance.current.destroy();
        };
    }, [results, state.recycled, state.energy, state.metal]);

    if (!results) return null;

    // Carbon gauge calculation
    const ud = BASE_DEFAULTS[state.metal] || BASE_DEFAULTS.aluminum;
    const gaugeW = Math.max(5, Math.min(100, (1 - results.carbonPerTonne / (ud.virgin * 1.35)) * 100));

    // Circularity SVG Ring
    const circ = 2 * Math.PI * 30;
    const dashArr = (results.circularity / 100) * circ;

    const handleExport = () => {
        window.print();
    };

    return (
        <div className={styles.resultsPanel} id="results-panel">
            <div className={styles.resultsSticky}>
                <div className={styles.resultsHeader}>
                    <LineChart size={18} />
                    <h3>Live Impact Results</h3>
                    <div className={styles.pulseDot}></div>
                </div>

                {/* Score Cards */}
                <div className={styles.scoreGrid}>
                    <div className={`${styles.scoreCard} ${styles.carbonCard}`}>
                        <div className={styles.scoreIcon}><Cloud size={20} /></div>
                        <div className={styles.scoreInfo}>
                            <span className={styles.scoreLabel}>Carbon Footprint</span>
                            <div className={styles.scoreVal}>
                                <span key={results.carbonPerTonne}>{results.carbonPerTonne.toLocaleString()}</span>
                                <span className={styles.scoreUnit}>kg CO₂e/t</span>
                            </div>
                            {getChange(results.carbonPerTonne, prevResults?.carbonPerTonne, true)}
                        </div>
                        <div className={styles.scoreGauge} style={{ '--gauge-w': `${gaugeW}%` } as React.CSSProperties}></div>
                    </div>

                    <div className={styles.scoreCard}>
                        <div className={styles.scoreIcon}><Weight size={20} /></div>
                        <div className={styles.scoreInfo}>
                            <span className={styles.scoreLabel}>Scenario Total CO₂</span>
                            <div className={styles.scoreVal}>
                                <span key={results.totalCarbon}>{results.totalCarbon.toLocaleString()}</span>
                                <span className={styles.scoreUnit}>kg</span>
                            </div>
                            {getChange(results.totalCarbon, prevResults?.totalCarbon, true)}
                        </div>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.circCard}`}>
                        <div className={styles.scoreIcon}><Recycle size={20} /></div>
                        <div className={styles.scoreInfo}>
                            <span className={styles.scoreLabel}>Circularity Score</span>
                            <div className={styles.scoreVal}>
                                <span key={results.circularity}>{results.circularity}</span><span className={styles.scoreUnit}>%</span>
                            </div>
                            {getChange(results.circularity, prevResults?.circularity, false)}
                        </div>
                        <svg className={styles.circularityRing} viewBox="0 0 80 80">
                            <circle className={styles.ringBg} cx="40" cy="40" r="30" />
                            <circle className={styles.ringFill} cx="40" cy="40" r="30" strokeDasharray={`${dashArr} ${circ}`} />
                        </svg>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.costCard}`}>
                        <div className={styles.scoreIcon}><IndianRupee size={20} /></div>
                        <div className={styles.scoreInfo}>
                            <span className={styles.scoreLabel}>Est. Cost /t</span>
                            <div className={styles.scoreVal}>
                                {CURRENCY_SYMBOL}<span key={results.costPerTonne}>{results.costPerTonne.toLocaleString(LOCALE)}</span>
                            </div>
                            {getChange(results.costPerTonne, prevResults?.costPerTonne, true)}
                        </div>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.costCard}`}>
                        <div className={styles.scoreIcon}><Vault size={20} /></div>
                        <div className={styles.scoreInfo}>
                            <span className={styles.scoreLabel}>Scenario Total Cost</span>
                            <div className={styles.scoreVal}>
                                {CURRENCY_SYMBOL}<span key={results.totalCost}>{results.totalCost.toLocaleString(LOCALE)}</span>
                            </div>
                            {getChange(results.totalCost, prevResults?.totalCost, true)}
                        </div>
                    </div>

                    <div className={`${styles.scoreCard} ${styles.paybackCard}`}>
                        <div className={styles.scoreIcon}><CalendarCheck size={20} /></div>
                        <div className={styles.scoreInfo}>
                            <span className={styles.scoreLabel}>Payback Period</span>
                            <div className={styles.scoreVal}>
                                <span key={results.payback}>{results.payback}</span><span className={styles.scoreUnit}>months</span>
                            </div>
                            {getChange(results.payback, prevResults?.payback, true)}
                        </div>
                    </div>
                </div>

                {/* Comparison Bar Chart */}
                <div className={styles.chartCard}>
                    <div className={styles.chartTitle}>
                        <ChartBar size={16} /> Carbon: Scenario vs. Baseline
                    </div>
                    <div className={styles.chartWrap}>
                        <canvas ref={compChartRef}></canvas>
                    </div>
                </div>

                {/* Circularity Breakdown */}
                <div className={styles.chartCard}>
                    <div className={styles.chartTitle}>
                        <ChartPie size={16} /> Circularity Breakdown
                    </div>
                    <div className={styles.chartWrap} style={{ height: '180px' }}>
                        <canvas ref={circChartRef}></canvas>
                    </div>
                </div>

                {/* Recommendation */}
                <div className={styles.recommendationCard}>
                    <div className={styles.recIcon}><Lightbulb size={24} /></div>
                    <div className={styles.recContent}>
                        <strong>AI Insight</strong>
                        <p>{getRecommendations()}</p>
                    </div>
                </div>

                {/* Export */}
                <button className={styles.exportBtn} onClick={handleExport}>
                    <FileDown size={18} /> Export Report
                </button>
            </div>
        </div>
    );
}
