import type { AssessmentResult } from './types';

export const DEMO_RESULT: AssessmentResult = {
    batchId: 'CM-2025-A7F3',
    timestamp: '2025-02-25T14:30:00.000Z',
    input: {
        metalType: 'aluminium',
        recycledContentPercent: 62,
        energySource: 'solar',
        transportDistanceKm: 280,
        productionVolumeTonnes: 150,
        endOfLifeRecyclabilityPercent: 90,
        wasteDiversionRatePercent: 78,
        renewableEnergySharePercent: 55,
        aiFilledFields: ['transportDistanceKm'],
    },
    carbonScore: 3.18,
    circularityScore: 72.4,
    carbonVsBenchmarkPercent: -80.7,
    circularityVsBenchmarkPercent: 90.5,
    grade: 'A',
};
