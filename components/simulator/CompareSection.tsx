
import React from 'react';
import { BASE_DEFAULTS, CURRENCY_SYMBOL, LOCALE } from '@/lib/simulator/constants';
import { Scale, ArrowLeftRight, Cloud, Recycle, IndianRupee, Leaf, Sprout } from 'lucide-react';
import styles from './Simulator.module.css';

interface CompareSectionProps {
    state: any;
    results: any;
}

export default function CompareSection({ state, results }: CompareSectionProps) {
    if (!results) return null;

    const ud = BASE_DEFAULTS[state.metal] || BASE_DEFAULTS.aluminum;
    const linCarbon = results.baseline;
    const linCost = ud.cost;

    const maxCarbon = Math.max(linCarbon, results.carbonPerTonne);
    const linBarWidth = (linCarbon / maxCarbon * 100) + '%';
    const cirBarWidth = (results.carbonPerTonne / maxCarbon * 100) + '%';

    const saved = linCarbon - results.carbonPerTonne;

    return (
        <section className={styles.compareSection} id="compare">
            <div className={`${styles.sectionHeader} ${styles.light}`}>
                <div className={styles.sectionTag}><Scale size={14} className="mr-1" /> Pathway Comparison</div>
                <h2>Linear vs. Circular Production</h2>
                <p>See how your circular choices stack up against traditional linear production for your chosen metal.</p>
            </div>
            <div className={styles.compareGrid}>
                <div className={`${styles.compareCard} ${styles.linearCard}`}>
                    <div className={styles.compareLabel}>
                        <ArrowLeftRight size={18} className="mr-2" /> Traditional Linear
                    </div>
                    <ul className={styles.compareStats} id="linearStats">
                        <li><Cloud size={14} /> <span>Carbon:</span> <strong>{linCarbon.toLocaleString()} kg CO₂e</strong></li>
                        <li><Recycle size={14} /> <span>Circularity:</span> <strong>5%</strong></li>
                        <li><IndianRupee size={14} /> <span>Cost:</span> <strong>{CURRENCY_SYMBOL}{linCost.toLocaleString(LOCALE)}</strong></li>
                        <li><Leaf size={14} /> <span>Recycled:</span> <strong>0%</strong></li>
                    </ul>
                    <div className={styles.compareBarWrap}>
                        <div className={`${styles.compareBar} ${styles.linearBar}`} style={{ width: linBarWidth }}></div>
                    </div>
                </div>
                <div className={styles.compareVs}>VS</div>
                <div className={`${styles.compareCard} ${styles.circularCard}`}>
                    <div className={styles.compareLabel}>
                        <Recycle size={18} className="mr-2" /> Your Circular Scenario
                    </div>
                    <ul className={styles.compareStats} id="circularStats">
                        <li><Cloud size={14} /> <span>Carbon:</span> <strong>{results.carbonPerTonne.toLocaleString()} kg CO₂e</strong></li>
                        <li><Recycle size={14} /> <span>Circularity:</span> <strong>{results.circularity}%</strong></li>
                        <li><IndianRupee size={14} /> <span>Cost:</span> <strong>{CURRENCY_SYMBOL}{results.costPerTonne.toLocaleString(LOCALE)}</strong></li>
                        <li><Leaf size={14} /> <span>Recycled:</span> <strong>{state.recycled}%</strong></li>
                    </ul>
                    <div className={styles.compareBarWrap}>
                        <div className={`${styles.compareBar} ${styles.circularBar}`} style={{ width: cirBarWidth }}></div>
                    </div>
                </div>
            </div>

            <div className={styles.savingsBanner} id="savingsBanner">
                <Sprout size={24} className="mr-3" />
                <span>
                    {saved > 0
                        ? <>Your choices save <strong>{saved.toLocaleString()} kg CO₂e/tonne</strong> compared to the linear baseline.</>
                        : <>Adjust your settings to achieve savings over the linear baseline.</>
                    }
                </span>
            </div>
        </section>
    );
}
