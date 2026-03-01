import type { MetalBatch, AssessmentResult, Grade } from './types';
import benchmarks from '../data/benchmarks.json';

const EMISSION_FACTORS: Record<string, { primary: number; secondary: number }> = {
    aluminium: { primary: 16.50, secondary: 0.50 },
    copper: { primary: 4.00, secondary: 0.70 },
    steel: { primary: 1.85, secondary: 0.43 },
    titanium: { primary: 35.00, secondary: 5.50 },
    zinc: { primary: 3.86, secondary: 0.65 },
};

const ENERGY_MULTIPLIERS: Record<string, number> = {
    coal: 1.40, gas: 1.10, grid_mix: 1.00, hydro: 0.30, solar: 0.20, wind: 0.15,
};

const TRANSPORT_FACTOR = 0.062; // kg CO₂e per tonne per km

export function calculateCarbonFootprint(batch: MetalBatch): number {
    const f = EMISSION_FACTORS[batch.metalType];
    const pf = 1 - batch.recycledContentPercent / 100;
    const sf = batch.recycledContentPercent / 100;
    const em = ENERGY_MULTIPLIERS[batch.energySource];
    const production = (pf * f.primary + sf * f.secondary) * em;
    const transport = (batch.transportDistanceKm * TRANSPORT_FACTOR) / 1000;
    return +(production + transport).toFixed(2);
}

export function calculateCircularityScore(batch: MetalBatch): number {
    const score =
        0.40 * batch.recycledContentPercent +
        0.25 * batch.endOfLifeRecyclabilityPercent +
        0.20 * batch.wasteDiversionRatePercent +
        0.15 * batch.renewableEnergySharePercent;
    return +Math.min(100, Math.max(0, score)).toFixed(1);
}

export function calculateGrade(carbon: number, circularity: number, metalType: string): Grade {
    const b = (benchmarks as any)[metalType];
    const carbonRatio = carbon / b.carbonBenchmark;
    const circRatio = circularity / b.circularityBenchmark;
    const composite = ((1 - carbonRatio) * 0.5) + ((circRatio - 1) * 0.5);
    if (composite >= 0.30) return 'A';
    if (composite >= 0.10) return 'B';
    if (composite >= -0.10) return 'C';
    if (composite >= -0.30) return 'D';
    return 'F';
}

export function runAssessment(batch: MetalBatch): AssessmentResult {
    const b = (benchmarks as any)[batch.metalType];
    const carbon = calculateCarbonFootprint(batch);
    const circ = calculateCircularityScore(batch);
    return {
        batchId: `CM-${Date.now().toString(36).toUpperCase()}`,
        timestamp: new Date().toISOString(),
        input: batch,
        carbonScore: carbon,
        circularityScore: circ,
        carbonVsBenchmarkPercent: +((carbon - b.carbonBenchmark) / b.carbonBenchmark * 100).toFixed(1),
        circularityVsBenchmarkPercent: +((circ - b.circularityBenchmark) / b.circularityBenchmark * 100).toFixed(1),
        grade: calculateGrade(carbon, circ, batch.metalType),
    };
}
export function generateComplianceReport(result: AssessmentResult) {
    const b = (benchmarks as any)[result.input.metalType];

    const cbam = result.carbonScore < b.carbonBenchmark * 0.5
        ? 'compliant'
        : result.carbonScore < b.carbonBenchmark
            ? 'at_risk'
            : 'non_compliant';

    const esg = result.circularityScore >= 60
        ? 'compliant'
        : result.circularityScore >= 40
            ? 'at_risk'
            : 'non_compliant';

    const dpp = result.input.recycledContentPercent >= 30
        ? 'compliant'
        : result.input.recycledContentPercent >= 15
            ? 'at_risk'
            : 'non_compliant';

    const epr = result.input.endOfLifeRecyclabilityPercent >= 85
        ? 'compliant'
        : result.input.endOfLifeRecyclabilityPercent >= 70
            ? 'at_risk'
            : 'non_compliant';

    return { cbam, esg, dpp, epr };
}
