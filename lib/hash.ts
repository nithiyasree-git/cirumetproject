import { AssessmentResult } from './types';

export async function generatePassportHash(result: AssessmentResult): Promise<string> {
    const data = JSON.stringify({
        batchId: result.batchId,
        timestamp: result.timestamp,
        carbonScore: result.carbonScore,
        circularityScore: result.circularityScore,
        metalType: result.input.metalType,
        recycledContentPercent: result.input.recycledContentPercent,
    });

    const encoder = new TextEncoder();
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(data));
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    return hashHex;
}
