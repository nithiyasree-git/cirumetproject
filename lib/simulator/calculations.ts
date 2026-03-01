
import { BASE_DEFAULTS, ENERGY_MULT, TRANSPORT_EF, SUPPLIER_DIST } from './constants';

export interface SimulatorState {
    metal: string;
    recycled: number;
    batch: number;
    unit: 'tonnes' | 'kg';
    energy: string;
    supplier: string;
    transport: string;
    distance: number;
    carbonPrice: number;
}

export interface CalculationResults {
    carbonPerTonne: number;
    totalCarbon: number;
    circularity: number;
    costPerTonne: number;
    totalCost: number;
    payback: number;
    baseline: number;
    recyclePctDrop: number;
}

export function calcResults(state: SimulatorState): CalculationResults {
    const m = state.metal;
    const rc = state.recycled / 100;
    const ud = BASE_DEFAULTS[m] || BASE_DEFAULTS.aluminum;
    const batch = state.unit === 'kg' ? state.batch / 1000 : state.batch;

    // 1. Carbon footprint per tonne
    const baseCarbon = ud.virgin * (1 - rc) + ud.recycled * rc;
    const energyCarbon = baseCarbon * (ENERGY_MULT[state.energy] || 1.0);

    // Transport contribution
    const supplierDist = SUPPLIER_DIST[state.supplier] || 50;
    const totalDist = supplierDist + state.distance;
    const transportCO2 = (TRANSPORT_EF[state.transport] || 0.1) * totalDist;

    const carbonPerTonne = energyCarbon + transportCO2;

    // 2. Circularity score (0–100)
    const recycledScore = rc * 70;
    const transportScore = (1 - (TRANSPORT_EF[state.transport] || 0.1) / 0.5) * 15;
    const energyScore = (1 - (ENERGY_MULT[state.energy] || 1.0) / 1.35) * 15;
    const circularity = Math.min(100, Math.round(recycledScore + transportScore + energyScore));

    // 3. Cost per tonne
    const recycledDiscount = rc * 0.40;
    const energyCostMult = (ENERGY_MULT[state.energy] || 1.0) * 0.2 + 0.8;
    const transportAdd = totalDist * 0.05;
    const costPerTonne = Math.round(
        ud.cost * (1 - recycledDiscount) * energyCostMult + transportAdd
    );

    // 4. Payback period
    const systemSaving = Math.max(0, state.carbonPrice * (ud.virgin - carbonPerTonne));
    const payback = systemSaving > 0 ? Math.max(1, Math.round((costPerTonne * 0.15) / (systemSaving / 12))) : 0;

    // Baseline: virgin, mixed grid, truck, local
    const baseline = Math.round(ud.virgin * ENERGY_MULT.mixed + TRANSPORT_EF.truck * (SUPPLIER_DIST.local + 500));

    return {
        carbonPerTonne: Math.round(carbonPerTonne),
        totalCarbon: Math.round(carbonPerTonne * batch),
        circularity,
        costPerTonne,
        totalCost: Math.round(costPerTonne * batch),
        payback,
        baseline,
        recyclePctDrop: Math.round((1 - (ud.virgin * (1 - rc) + ud.recycled * rc) / ud.virgin) * 100)
    };
}
