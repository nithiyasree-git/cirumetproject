
import React from 'react';
import { LOCALE } from '@/lib/simulator/constants';
import { Leaf, Recycle, Zap, Truck, Factory, Globe, FlaskConical } from 'lucide-react';
import styles from './Simulator.module.css';

interface HeroProps {
    carbonPerTonne: number;
    circularity: number;
    costPerTonne: number;
}

export default function Hero({ carbonPerTonne, circularity, costPerTonne }: HeroProps) {
    return (
        <section className={styles.hero} id="hero">
            <div className={styles.heroLeaves}>
                <div className={`${styles.heroLeaf} ${styles.hl1}`}>🍃</div>
                <div className={`${styles.heroLeaf} ${styles.hl2}`}>🌿</div>
                <div className={`${styles.heroLeaf} ${styles.hl3}`}>🍂</div>
                <div className={`${styles.heroLeaf} ${styles.hl4}`}>🍃</div>
                <div className={`${styles.heroLeaf} ${styles.hl5}`}>🌱</div>
            </div>
            <div className={styles.heroContent}>
                <div className={styles.heroBadge}>
                    <Leaf size={14} className="mr-2" /> AI-Driven LCA Tool
                </div>
                <h1 className={styles.heroTitle}>
                    <span className={styles.accent}>What-If</span><br />
                    Simulator
                </h1>
                <p className={styles.heroSub}>
                    Test sustainability choices before production.<br />
                    See how every decision shapes your <strong>carbon footprint</strong>, <strong>circularity score</strong>,
                    <strong>cost</strong>, and <strong>payback</strong> — instantly.
                </p>
                <div className={styles.heroChips}>
                    <span className={styles.chip}><Recycle size={14} className="mr-1" /> Recycled Content</span>
                    <span className={styles.chip}><Zap size={14} className="mr-1" /> Energy Source</span>
                    <span className={styles.chip}><Truck size={14} className="mr-1" /> Transport</span>
                    <span className={styles.chip}><Factory size={14} className="mr-1" /> Suppliers</span>
                </div>
                <a href="#simulator" className={styles.ctaBtn}>
                    <FlaskConical size={18} className="mr-2" /> Run Your Scenario
                </a>
            </div>
            <div className={styles.heroVisual}>
                <div className={styles.heroGlobe}>
                    <div className={`${styles.globeRing} ${styles.ring1}`}></div>
                    <div className={`${styles.globeRing} ${styles.ring2}`}></div>
                    <div className={`${styles.globeRing} ${styles.ring3}`}></div>
                    <div className={styles.globeCore}>
                        <Globe size={80} />
                    </div>
                    <div className={`${styles.globeStat} ${styles.s1}`}>
                        <span className={styles.val}>{carbonPerTonne?.toLocaleString() || 0}</span>
                        <span className={styles.lbl}>kg CO₂e</span>
                    </div>
                    <div className={`${styles.globeStat} ${styles.s2}`}>
                        <span className={styles.val}>{circularity || 0}</span>
                        <span className={styles.lbl}>% Circular</span>
                    </div>
                    <div className={`${styles.globeStat} ${styles.s3}`}>
                        <span className={styles.val}>{costPerTonne?.toLocaleString(LOCALE) || 0}</span>
                        <span className={styles.lbl}>₹/tonne</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
