import defaults from '../data/defaults.json';
import type { MetalBatch, MetalType } from './types';

export function aiFillBatch(metalType: MetalType, partial: Partial<MetalBatch>): {
    filled: MetalBatch; aiFilledFields: string[];
} {
    const d = (defaults as any)[metalType];
    const aiFilledFields: string[] = [];
    const get = (key: string, val: any) => {
        if (val !== undefined && val !== null && val !== '') return val;
        aiFilledFields.push(key); return d[key];
    };
    return {
        filled: {
            metalType,
            recycledContentPercent: get('recycledContentPercent', partial.recycledContentPercent),
            energySource: get('energySource', partial.energySource),
            transportDistanceKm: get('transportDistanceKm', partial.transportDistanceKm),
            productionVolumeTonnes: get('productionVolumeTonnes', partial.productionVolumeTonnes),
            endOfLifeRecyclabilityPercent: get('endOfLifeRecyclabilityPercent', partial.endOfLifeRecyclabilityPercent),
            wasteDiversionRatePercent: get('wasteDiversionRatePercent', partial.wasteDiversionRatePercent),
            renewableEnergySharePercent: get('renewableEnergySharePercent', partial.renewableEnergySharePercent),
            aiFilledFields,
        },
        aiFilledFields,
    };
}
