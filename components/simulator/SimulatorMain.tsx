
"use client";
import React, { useState, useEffect } from 'react';
import { calcResults, SimulatorState, CalculationResults } from '@/lib/simulator/calculations';
import Hero from './Hero';
import InputsPanel from './InputsPanel';
import ResultsPanel from './ResultsPanel';
import CompareSection from './CompareSection';
import NatureLayer from './NatureLayer';
import PrintReport from './PrintReport';
import styles from './Simulator.module.css';

export default function SimulatorMain() {
    const [state, setState] = useState<SimulatorState>({
        metal: 'aluminum',
        batch: 100,
        unit: 'tonnes',
        recycled: 30,
        energy: 'mixed',
        supplier: 'local',
        transport: 'truck',
        distance: 500,
        carbonPrice: 50
    });

    const [results, setResults] = useState<CalculationResults | null>(null);

    // Initial calculation and updates
    useEffect(() => {
        setResults(calcResults(state));
    }, [state]);

    const updateState = (key: string, value: any) => {
        setState(prev => ({ ...prev, [key]: value }));
    };

    const updateBatch = (val: string) => {
        const n = parseFloat(val) || 0;
        updateState('batch', n);
    };

    const updateUnit = (unit: 'tonnes' | 'kg') => {
        updateState('unit', unit);
    };

    const updateDistance = (val: string) => {
        updateState('distance', parseInt(val) || 0);
    };

    const updateCarbonPrice = (val: string) => {
        updateState('carbonPrice', parseInt(val) || 0);
    };

    return (
        <div className={styles.simulatorWrapper}>
            <NatureLayer />

            <Hero
                carbonPerTonne={results?.carbonPerTonne || 0}
                circularity={results?.circularity || 0}
                costPerTonne={results?.costPerTonne || 0}
            />

            <div className={styles.simulatorMain} id="simulator">
                <div className={styles.simContainer}>
                    <div className={styles.simHeader}>
                        <div className={styles.sectionTag}>Interactive Tool</div>
                        <h2>Configure Your Scenario</h2>
                        <p>Adjust the sliders and options below to see real-time impact on sustainability and cost.</p>
                    </div>

                    <div className={styles.simGrid}>
                        <InputsPanel
                            state={state}
                            updateState={updateState}
                            updateBatch={updateBatch}
                            updateUnit={updateUnit}
                            updateDistance={updateDistance}
                            updateCarbonPrice={updateCarbonPrice}
                        />

                        <ResultsPanel
                            state={state}
                            results={results}
                        />
                    </div>
                </div>
            </div>

            <CompareSection state={state} results={results} />

            <section className={styles.footerInfo}>
                <div className={styles.container}>
                    <p>© 2026 CircuMet AI • High-Fidelity Sustainability Simulator</p>
                </div>
            </section>

            {/* Print Report (Hidden from screen) */}
            <PrintReport state={state} results={results} />
        </div>
    );
}
