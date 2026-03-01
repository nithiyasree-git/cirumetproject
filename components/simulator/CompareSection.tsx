
import React from 'react';
import { BASE_DEFAULTS, CURRENCY_SYMBOL, LOCALE } from '@/lib/simulator/constants';
import { CheckCircle, TrendingDown, Zap, DollarSign, Leaf, Award, AlertCircle } from 'lucide-react';
import styles from './Simulator.module.css';

interface CompareSectionProps {
    state: any;
    results: any;
}

export default function CompareSection({ state, results }: CompareSectionProps) {
    if (!results) return null;

    const ud = BASE_DEFAULTS[state.metal] || BASE_DEFAULTS.aluminum;
    const batchSizeInTonnes = state.unit === 'kg' ? state.batch / 1000 : state.batch;
    
    // LINEAR SCENARIO (baseline - virgin material, standard practices)
    const linCarbonPerTonne = results.baseline;
    const linTotalCarbon = linCarbonPerTonne * batchSizeInTonnes;
    const linCostPerTonne = ud.cost;
    const linTotalCost = linCostPerTonne * batchSizeInTonnes;
    const linCircularity = 5; // Standard linear = 5%
    const linRecycled = 0;
    
    // CIRCULAR SCENARIO (user's choices)
    const cirCarbonPerTonne = results.carbonPerTonne;
    const cirTotalCarbon = results.totalCarbon;
    const cirCostPerTonne = results.costPerTonne;
    const cirTotalCost = results.totalCost;
    const cirCircularity = results.circularity;
    const cirRecycled = state.recycled;

    // CALCULATIONS
    const carbonSavingPerTonne = Math.max(0, linCarbonPerTonne - cirCarbonPerTonne);
    const carbonSavingTotal = Math.max(0, linTotalCarbon - cirTotalCarbon);
    const carbonSavingPercentage = Math.round((carbonSavingTotal / linTotalCarbon) * 100);
    
    const costDifference = cirTotalCost - linTotalCost;
    const costDifferencePercentage = Math.abs(Math.round((costDifference / linTotalCost) * 100));
    
    const circularityGain = cirCircularity - linCircularity;
    
    // OPTION A: Bars grow with batch size (shows total impact at scale)
    // Reference = Max of both scenarios, ensures both bars visible and proportional
    const maxTotalCarbon = Math.max(linTotalCarbon, cirTotalCarbon);
    const refScale = maxTotalCarbon || 1; // Fallback to 1 if zero
    const linBarWidth = (linTotalCarbon / refScale * 100) + '%';
    const cirBarWidth = (cirTotalCarbon / refScale * 100) + '%';

    const impactLevel = carbonSavingPercentage >= 50 ? 'high' : carbonSavingPercentage >= 25 ? 'medium' : 'low';

    return (
        <section className={styles.compareSection} id="compare">
            <div className={`${styles.sectionHeader} ${styles.light}`}>
                <div className={styles.sectionTag}><Award size={14} className="mr-1" /> Pathway Comparison</div>
                <h2>Linear vs. Circular Production</h2>
                <p>See how your sustainable choices transform your environmental and financial impact for {batchSizeInTonnes} {state.unit} of {state.metal}.</p>
            </div>

            {/* Dark Green Comparison Cards */}
            <div className={styles.compareGrid}>
                <div className={`${styles.compareCard} ${styles.linearCard}`}>
                    <div className={styles.compareLabel}>
                        <AlertCircle size={18} className="mr-2" /> Traditional Linear Model
                    </div>
                    <ul className={styles.compareStats} id="linearStats">
                        <li><Zap size={14} /> <span>Carbon Intensity:</span> <strong>{linCarbonPerTonne.toLocaleString()} kg/t</strong></li>
                        <li><TrendingDown size={14} /> <span>Total Carbon:</span> <strong>{linTotalCarbon.toLocaleString()} kg</strong></li>
                        <li><Leaf size={14} /> <span>Circularity Score:</span> <strong>{linCircularity}% (No Reuse)</strong></li>
                        <li><DollarSign size={14} /> <span>Total Cost:</span> <strong>{CURRENCY_SYMBOL}{linTotalCost.toLocaleString(LOCALE)}</strong></li>
                    </ul>
                    <div className={styles.compareBarWrap}>
                        <div className={`${styles.compareBar} ${styles.linearBar}`} style={{ width: linBarWidth }}></div>
                    </div>
                </div>

                <div className={styles.compareVs}>VS</div>

                <div className={`${styles.compareCard} ${styles.circularCard}`}>
                    <div className={styles.compareLabel}>
                        <CheckCircle size={18} className="mr-2" /> Your Circular Scenario
                    </div>
                    <ul className={styles.compareStats} id="circularStats">
                        <li><Zap size={14} /> <span>Carbon Intensity:</span> <strong>{cirCarbonPerTonne.toLocaleString()} kg/t</strong></li>
                        <li><TrendingDown size={14} /> <span>Total Carbon:</span> <strong>{cirTotalCarbon.toLocaleString()} kg</strong></li>
                        <li><Leaf size={14} /> <span>Circularity Score:</span> <strong>{cirCircularity}% ({cirRecycled}% recycled)</strong></li>
                        <li><DollarSign size={14} /> <span>Total Cost:</span> <strong>{CURRENCY_SYMBOL}{cirTotalCost.toLocaleString(LOCALE)}</strong></li>
                    </ul>
                    <div className={styles.compareBarWrap}>
                        <div className={`${styles.compareBar} ${styles.circularBar}`} style={{ width: cirBarWidth }}></div>
                    </div>
                </div>
            </div>

            {/* Impact Metrics Banner */}
            <div className={`${styles.impactMetricsBanner} ${styles[`impact-${impactLevel}`]}`}>
                <div className={styles.metricItem}>
                    <div className={styles.metricValue}>
                        {carbonSavingPercentage}%
                    </div>
                    <div className={styles.metricLabel}>Carbon Reduction</div>
                </div>
                <div className={styles.metricSeparator}></div>
                <div className={styles.metricItem}>
                    <div className={styles.metricValue}>
                        {carbonSavingTotal.toLocaleString()}
                    </div>
                    <div className={styles.metricLabel}>kg CO₂e Saved</div>
                </div>
                <div className={styles.metricSeparator}></div>
                <div className={styles.metricItem}>
                    <div className={styles.metricValue}>
                        {circularityGain > 0 ? '+' : ''}{circularityGain}%
                    </div>
                    <div className={styles.metricLabel}>Circularity Gain</div>
                </div>
                <div className={styles.metricSeparator}></div>
                <div className={styles.metricItem}>
                    <div className={`${styles.metricValue} ${costDifference > 0 ? styles.costHigher : styles.costLower}`}>
                        {costDifference > 0 ? '+' : ''}{CURRENCY_SYMBOL}{Math.abs(costDifference).toLocaleString(LOCALE)}
                    </div>
                    <div className={styles.metricLabel}>
                        {costDifference > 0 ? `+${costDifferencePercentage}% Cost` : `−${costDifferencePercentage}% Cost`}
                    </div>
                </div>
            </div>

            {/* Savings Insight Banner */}
            <div className={styles.insightBanner}>
                <div className={styles.insightContent}>
                    <div className={styles.insightIcon}>
                        {carbonSavingPercentage >= 50 ? (
                            <div className={styles.iconHighImpact}>🌟</div>
                        ) : carbonSavingPercentage >= 25 ? (
                            <div className={styles.iconMediumImpact}>✨</div>
                        ) : (
                            <div className={styles.iconLowImpact}>💡</div>
                        )}
                    </div>
                    <div>
                        <h3 className={styles.insightTitle}>
                            {carbonSavingPercentage >= 50 
                                ? '🌍 Exceptional Sustainability Impact' 
                                : carbonSavingPercentage >= 25 
                                ? '🌱 Strong Circular Economy Performance' 
                                : '💚 Start of Your Circular Journey'}
                        </h3>
                        <p className={styles.insightText}>
                            {carbonSavingPercentage >= 50
                                ? `Your circular choices deliver outstanding environmental benefits! You're saving ${carbonSavingTotal.toLocaleString()} kg CO₂e and achieving ${cirCircularity}% circularity. This positions you as an ESG leader in the metals industry.`
                                : carbonSavingPercentage >= 25 
                                ? `Your approach shows meaningful progress toward sustainability. By increasing recycled content or switching to renewable energy, you could achieve even greater carbon reductions.`
                                : `You're taking the first steps toward sustainability. Increasing recycled content and optimizing transport could significantly boost your impact.`
                            }
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
