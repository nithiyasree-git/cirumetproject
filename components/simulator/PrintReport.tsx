
import React from 'react';
import { CURRENCY_SYMBOL, LOCALE } from '@/lib/simulator/constants';
import { Leaf } from 'lucide-react';
import styles from './Simulator.module.css';

interface PrintReportProps {
    state: any;
    results: any;
}

export default function PrintReport({ state, results }: PrintReportProps) {
    if (!results) return null;

    const date = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className={`${styles.printOnly} ${styles.reportContainer}`}>
            <div className={styles.reportHeader}>
                <div className={styles.reportLogo}>
                    <Leaf size={24} className="mr-2 inline" /> CircuMet
                </div>
                <div className={styles.reportMeta}>
                    <h1>Sustainability Impact Assessment</h1>
                    <p>Generated on: {date}</p>
                </div>
            </div>

            <div className={styles.reportSection}>
                <div className={styles.reportSectionHeader}>
                    <div className={styles.sectionBadge}>01</div>
                    <h2>Scenario Configuration</h2>
                </div>
                <div className={styles.reportGrid}>
                    <div className={styles.reportItem}>
                        <strong>Metal Type:</strong>
                        <span>{state.metal.charAt(0).toUpperCase() + state.metal.slice(1)}</span>
                    </div>
                    <div className={styles.reportItem}>
                        <strong>Project Scope:</strong>
                        <span>{state.batch} {state.unit}</span>
                    </div>
                    <div className={styles.reportItem}>
                        <strong>Recycled Content:</strong>
                        <span>{state.recycled}%</span>
                    </div>
                    <div className={styles.reportItem}>
                        <strong>Energy Source:</strong>
                        <span>{state.energy.charAt(0).toUpperCase() + state.energy.slice(1)}</span>
                    </div>
                    <div className={styles.reportItem}>
                        <strong>Transport Mode:</strong>
                        <span>{state.transport.charAt(0).toUpperCase() + state.transport.slice(1)}</span>
                    </div>
                    <div className={styles.reportItem}>
                        <strong>Sourcing Distance:</strong>
                        <span>{state.distance} km</span>
                    </div>
                </div>
            </div>

            <div className={styles.reportSection}>
                <div className={styles.reportSectionHeader}>
                    <div className={styles.sectionBadge}>02</div>
                    <h2>Environmental & Financial Impact</h2>
                </div>
                <div className={styles.reportImpactContainer}>
                    <div className={styles.impactSubsection}>
                        <h3 className={styles.subsectionTitle}>Environmental Metrics</h3>
                        <div className={styles.reportTable}>
                            <div className={`${styles.reportRow} ${styles.header}`}>
                                <div>Metric</div>
                                <div>Value</div>
                                <div>Industry Baseline</div>
                                <div>Savings</div>
                            </div>
                            <div className={styles.reportRow}>
                                <div>Carbon Intensity</div>
                                <div>{results.carbonPerTonne.toLocaleString()} kg CO₂e/t</div>
                                <div>{results.baseline.toLocaleString()} kg CO₂e/t</div>
                                <div className={styles.saving}>{Math.max(0, results.baseline - results.carbonPerTonne).toLocaleString()} kg CO₂e/t</div>
                            </div>
                            <div className={styles.reportRow}>
                                <div>Total Scenario Carbon</div>
                                <div>{results.totalCarbon.toLocaleString()} kg CO₂e</div>
                                <div>-</div>
                                <div>-</div>
                            </div>
                            <div className={styles.reportRow}>
                                <div>Circularity Score</div>
                                <div>{results.circularity}%</div>
                                <div>5% (Linear)</div>
                                <div className={styles.saving}>+{results.circularity - 5}%</div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.impactSubsection}>
                        <h3 className={styles.subsectionTitle}>Financial Metrics</h3>
                        <div className={styles.reportTable}>
                            <div className={`${styles.reportRow} ${styles.header}`}>
                                <div>Metric</div>
                                <div>Value</div>
                                <div>Industry Baseline</div>
                                <div>Savings</div>
                            </div>
                            <div className={styles.reportRow}>
                                <div>Estimated Cost</div>
                                <div>{CURRENCY_SYMBOL}{results.costPerTonne.toLocaleString(LOCALE)} /t</div>
                                <div>-</div>
                                <div>-</div>
                            </div>
                            <div className={styles.reportRow}>
                                <div>Total Scenario Cost</div>
                                <div>{CURRENCY_SYMBOL}{results.totalCost.toLocaleString(LOCALE)}</div>
                                <div>-</div>
                                <div>-</div>
                            </div>
                            <div className={styles.reportRow}>
                                <div>Payback Period</div>
                                <div>{results.payback} Months</div>
                                <div>-</div>
                                <div>-</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.reportSection}>
                <div className={styles.reportSectionHeader}>
                    <div className={styles.sectionBadge}>03</div>
                    <h2>Strategic Recommendations</h2>
                </div>
                <div className={styles.reportRecommendations}>
                    {state.recycled < 80 && (
                        <div className={styles.reportRec}>
                            <strong>Material Optimization:</strong> Increasing recycled content from {state.recycled}% to 80% could shift your circularity score by ~20 points.
                        </div>
                    )}
                    {state.energy !== 'renewable' && (
                        <div className={styles.reportRec}>
                            <strong>Energy Transition:</strong> Transitioning to renewable energy sources is the highest-leverage action for reducing scope 2 emissions.
                        </div>
                    )}
                    {(state.transport === 'truck' || state.transport === 'air') && (
                        <div className={styles.reportRec}>
                            <strong>Logistics Efficiency:</strong> Shifting from road/air to rail or sea can reduce transport-related emissions by over 60%.
                        </div>
                    )}
                    <div className={styles.reportRec}>
                        <strong>Financial Outlook:</strong> At a carbon price of {CURRENCY_SYMBOL}{state.carbonPrice}/t, your selected sustainability strategy models a payback of {results.payback} months against the capital expenditure for green procurement.
                    </div>
                </div>
            </div>

            <div className={styles.reportFooter}>
                <p>© 2026 CircuMet AI. This report is for simulation purposes only based on industry LCA averages.</p>
            </div>
        </div>
    );
}
