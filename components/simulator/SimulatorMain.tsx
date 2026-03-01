
"use client";

import React, { useState, useMemo } from 'react';
import { Leaf, Sparkles, Download } from 'lucide-react';
import styles from './Simulator.module.css';
import InputsPanel from './InputsPanel';
import ResultsPanel from './ResultsPanel';
import CompareSection from './CompareSection';
import PrintReport from './PrintReport';
import { calcResults, SimulatorState } from '@/lib/simulator/calculations';

const NatureLayer = () => {
    return (
        <div className={styles.natureLayer}>
            {[...Array(12)].map((_, i) => (
                <div
                    key={i}
                    className={styles.leaf}
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDuration: `${14 + Math.random() * 10}s`,
                        animationDelay: `${Math.random() * -20}s`,
                        color: i % 2 === 0 ? '#52b788' : '#bc6c25'
                    }}
                >
                    <Leaf size={16 + Math.random() * 20} strokeWidth={1} />
                </div>
            ))}
            <div className={styles.orb} style={{ width: '40vw', height: '40vw', left: '-10%', top: '10%', background: '#2d6a4f' }}></div>
            <div className={styles.orb} style={{ width: '30vw', height: '30vw', right: '-5%', bottom: '5%', background: '#dda15e' }}></div>
        </div>
    );
};

export default function SimulatorMain() {
    const [state, setState] = useState<SimulatorState>({
        metal: 'aluminum',
        batch: 100,
        unit: 'tonnes',
        recycled: 15,
        supplier: 'regional',
        energy: 'mixed',
        transport: 'truck',
        distance: 1200,
        carbonPrice: 85
    });

    const results = useMemo(() => calcResults(state), [state]);

    const updateState = (key: string, value: any) => {
        setState(prev => ({ ...prev, [key]: value }));
    };

    const updateBatch = (value: string) => {
        const num = parseFloat(value) || 0;
        updateState('batch', num);
    };

    const updateUnit = (unit: 'tonnes' | 'kg') => {
        updateState('unit', unit);
    };

    const updateDistance = (value: string) => {
        updateState('distance', parseInt(value) || 0);
    };

    const updateCarbonPrice = (value: string) => {
        updateState('carbonPrice', parseInt(value) || 0);
    };

    const handleDownloadReport = () => {
        const printWindow = window.open('', '', 'width=1000,height=600');
        if (printWindow) {
            const reportHTML = generateReportHTML();
            printWindow.document.write(reportHTML);
            printWindow.document.close();
            setTimeout(() => {
                printWindow.print();
            }, 250);
        }
    };

    const generateReportHTML = () => {
        const date = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const carbonSavedPct = Math.round((Math.max(0, results.baseline - results.totalCarbon) / results.baseline) * 100) || 0;

        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>CircuMet - Sustainability Impact Assessment</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Georgia', 'Segoe UI', serif;
            line-height: 1.7;
            color: #1a2e1e;
            background: #fff;
            padding: 40px;
        }
        .report-container {
            max-width: 900px;
            margin: 0 auto;
            background: #fff;
        }
        .report-header {
            border-bottom: 3px solid #52b788;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .report-logo {
            font-size: 24px;
            font-weight: 800;
            color: #2d6a4f;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .report-meta h1 {
            font-size: 28px;
            margin-bottom: 5px;
        }
        .report-meta p {
            color: #7a9680;
        }
        .section {
            margin-bottom: 40px;
            page-break-inside: avoid;
        }
        .section-header {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
            border-left: 4px solid #52b788;
            padding-left: 15px;
        }
        .section-badge {
            background: #52b788;
            color: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            flex-shrink: 0;
            font-size: 16px;
        }
        .section-header h2 {
            font-size: 20px;
            font-weight: 700;
            letter-spacing: 0.5px;
        }
        .report-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-bottom: 20px;
        }
        .report-item {
            background: #f5edd8;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #52b788;
        }
        .report-item strong {
            color: #2d6a4f;
            display: block;
            font-size: 0.85rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
            font-weight: 700;
        }
        .report-item span {
            font-size: 16px;
            font-weight: 600;
            color: #1a3a2a;
        }
        .report-item span {
            font-size: 1.3rem;
            font-weight: 700;
            color: #1a3a2a;
        }
        .metrics-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            border-radius: 6px;
            overflow: hidden;
        }
        .metrics-table th,
        .metrics-table td {
            padding: 14px;
            text-align: left;
            border-bottom: 1px solid #d8f3dc;
        }
        .metrics-table th {
            background: #2d6a4f;
            color: white;
            font-weight: 700;
            text-transform: uppercase;
            font-size: 13px;
            letter-spacing: 0.5px;
        }
        .metrics-table tr:nth-child(even) {
            background: #f5edd8;
        }
        .metrics-table tr:hover {
            background: rgba(82, 183, 136, 0.05);
        }
        .saving {
            color: #2d6a4f;
            font-weight: 700;
        }
        .comparison-box {
            background: #d8f3dc;
            border-left: 4px solid #52b788;
            padding: 25px;
            border-radius: 8px;
            margin: 25px 0;
        }
        .comparison-box h3 {
            margin-bottom: 15px;
            color: #2d6a4f;
            font-size: 16px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .comparison-box p {
            line-height: 1.7;
            color: #1a2e1e;
        }
        .comparison-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 15px;
        }
        .comparison-item {
            padding: 10px;
            background: white;
            border-radius: 4px;
        }
        .comparison-label {
            font-weight: 600;
            color: #2d6a4f;
            margin-bottom: 5px;
        }
        .comparison-value {
            font-size: 1.4rem;
            font-weight: 700;
            color: #1a3a2a;
        }
        .footer {
            text-align: center;
            margin-top: 50px;
            padding-top: 25px;
            border-top: 2px solid #d8f3dc;
            color: #7a9680;
            font-size: 0.85rem;
            line-height: 1.6;
        }
        @media print {
            body { padding: 0; }
            .report-container { margin: 0; }
        }
    </style>
</head>
<body>
    <div class="report-container">
        <div class="report-header">
            <div class="report-logo">CIRCONET - SUSTAINABILITY REPORT</div>
            <div class="report-meta">
                <h1>Environmental Impact Assessment</h1>
                <p style="margin-top: 8px; font-style: italic;">Generated on ${date}</p>
            </div>
        </div>

        <div class="section">
            <div class="section-header">
                <div class="section-badge">01</div>
                <h2>Scenario Configuration</h2>
            </div>
            <div class="report-grid">
                <div class="report-item">
                    <strong>Metal Type:</strong>
                    <span>${state.metal.charAt(0).toUpperCase() + state.metal.slice(1)}</span>
                </div>
                <div class="report-item">
                    <strong>Batch Size:</strong>
                    <span>${state.batch} ${state.unit}</span>
                </div>
                <div class="report-item">
                    <strong>Recycled Content:</strong>
                    <span>${state.recycled}%</span>
                </div>
                <div class="report-item">
                    <strong>Energy Source:</strong>
                    <span>${state.energy.charAt(0).toUpperCase() + state.energy.slice(1)}</span>
                </div>
                <div class="report-item">
                    <strong>Transport Mode:</strong>
                    <span>${state.transport.charAt(0).toUpperCase() + state.transport.slice(1)}</span>
                </div>
                <div class="report-item">
                    <strong>Distance:</strong>
                    <span>${state.distance} km</span>
                </div>
            </div>
        </div>

        <div class="section">
            <div class="section-header">
                <div class="section-badge">02</div>
                <h2>Environmental & Financial Impact</h2>
            </div>
            
            <table class="metrics-table">
                <thead>
                    <tr>
                        <th>Metric</th>
                        <th>Your Scenario</th>
                        <th>Industry Baseline</th>
                        <th>Savings</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Carbon Intensity</td>
                        <td>${results.carbonPerTonne.toLocaleString()} kg CO₂e/t</td>
                        <td>${results.baseline.toLocaleString()} kg CO₂e/t</td>
                        <td class="saving">${Math.max(0, results.baseline - results.carbonPerTonne).toLocaleString()} kg CO₂e/t</td>
                    </tr>
                    <tr>
                        <td>Total Scenario Carbon</td>
                        <td>${results.totalCarbon.toLocaleString()} kg CO₂e</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Circularity Score</td>
                        <td>${results.circularity}% / 100</td>
                        <td>5% (Linear)</td>
                        <td class="saving">+${results.circularity - 5}%</td>
                    </tr>
                    <tr>
                        <td>Cost Per Tonne</td>
                        <td>₹${results.costPerTonne.toLocaleString()}</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Total Cost</td>
                        <td>₹${results.totalCost.toLocaleString()}</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>

            <div class="comparison-box">
                <h3 style="margin-bottom: 15px; border-bottom: 2px solid #2d6a4f; padding-bottom: 10px;">Pathway Comparison: Linear vs. Circular</h3>
                <div class="comparison-row">
                    <div class="comparison-item">
                        <div class="comparison-label">Traditional Linear Pathway</div>
                        <div class="comparison-value">${results.baseline.toLocaleString()} kg CO₂e</div>
                    </div>
                    <div class="comparison-item">
                        <div class="comparison-label">Your Circular Scenario</div>
                        <div class="comparison-value">${results.carbonPerTonne.toLocaleString()} kg CO₂e</div>
                    </div>
                </div>
                <div style="text-align: center; color: #2d6a4f; font-weight: 700; margin-top: 15px; padding: 12px; background: rgba(82, 183, 136, 0.1); border-radius: 4px;">
                    Net Carbon Reduction: <strong>${Math.max(0, results.baseline - results.carbonPerTonne).toLocaleString()} kg CO₂e/tonne</strong>
                </div>
            </div>
        </div>

        <div class="section">
            <div class="section-header">
                <div class="section-badge">03</div>
                <h2>Key Insights & Recommendations</h2>
            </div>
            ${
                results.circularity > 80 && carbonSavedPct > 50
                    ? `<div class="comparison-box" style="background: #b7e4c7; border-left-color: #2d6a4f;">
                        <h3 style="color: #2d6a4f;">CLASSIFICATION: Sustainability Leader</h3>
                        <p style="margin-top: 10px;">Your current configuration exceeds industry benchmarks. This optimized setup is well-suited for ESG reporting and positions your organization as an environmental leader in the metal recycling sector. Consider pursuing carbon credit certification.</p>
                    </div>`
                    : `<div class="comparison-box">
                        <h3 style="color: #2d6a4f;">CLASSIFICATION: Optimized Performance</h3>
                        <p style="margin-top: 10px;">Your scenario demonstrates effective environmental stewardship with balanced financial considerations. To improve circularity further, consider increasing recycled content ratios or transitioning to renewable energy sources for your production process.</p>
                    </div>`
            }
            <div style="margin-top: 20px; padding: 12px; background: #f5edd8; border-radius: 4px;">
                <p><strong>Payback Period:</strong> ${results.payback} months for this circular investment strategy.</p>
            </div>
        </div>

        <div class="footer">
            <p>This report was generated by CircuMet - Your Circular Economy Simulator</p>
            <p style="margin-top: 10px; font-size: 0.8rem;">© 2025 CircuMet. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
        `;
    };

    return (
        <div className={styles.simulatorWrapper}>
            <NatureLayer />

            <main className={styles.simulatorMain}>
                <div className={styles.simContainer}>
                    <header className={styles.simHeader}>
                        <div className={styles.sectionTag}>
                            <Sparkles size={14} />
                            <span>Premium Analytics</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                            What-If <span className="text-green-600">Simulator</span>
                        </h1>
                        <p className="text-slate-600 text-lg">
                            Model sustainability scenarios and calculate circular economy impact in real-time.
                        </p>
                    </header>

                    <div className={styles.simGrid}>
                        <InputsPanel
                            state={state}
                            results={results}
                            updateState={updateState}
                            updateBatch={updateBatch}
                            updateUnit={updateUnit}
                            updateDistance={updateDistance}
                            updateCarbonPrice={updateCarbonPrice}
                        />
                        <ResultsPanel results={results} state={state} onDownload={handleDownloadReport} />
                    </div>

                    <CompareSection state={state} results={results} />

                    <PrintReport state={state} results={results} />
                </div>
            </main>
        </div>
    );
}
