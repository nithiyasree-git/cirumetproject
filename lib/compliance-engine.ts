import type { AssessmentResult, ComplianceResult, ComplianceStatus } from './types';
import benchmarks from '../data/benchmarks.json';

export function runComplianceCheck(result: AssessmentResult): ComplianceResult {
    const b = (benchmarks as any)[result.input.metalType];
    const cbamThreshold = b.carbonBenchmark * 0.5;

    const cbam = result.carbonScore <= cbamThreshold
        ? { status: 'compliant' as ComplianceStatus, threshold: `< ${cbamThreshold} kg CO₂e/t`, detail: `Carbon score of ${result.carbonScore} kg is below the CBAM threshold. You are export-ready to EU markets.` }
        : result.carbonScore <= b.carbonBenchmark
            ? { status: 'at_risk' as ComplianceStatus, threshold: `< ${cbamThreshold} kg CO₂e/t`, detail: `Score of ${result.carbonScore} exceeds the low-carbon threshold. CBAM tariffs may apply on EU exports.` }
            : { status: 'non_compliant' as ComplianceStatus, threshold: `< ${cbamThreshold} kg CO₂e/t`, detail: `Score of ${result.carbonScore} exceeds industry average. Significant CBAM tariffs will apply.` };

    const esgBee = result.circularityScore >= 60
        ? { status: 'compliant' as ComplianceStatus, threshold: '≥ 60% circularity', detail: `Circularity of ${result.circularityScore}% meets the India BEE ESG disclosure requirement.` }
        : result.circularityScore >= 40
            ? { status: 'at_risk' as ComplianceStatus, threshold: '≥ 60% circularity', detail: `Score of ${result.circularityScore}% is below the preferred threshold. Improve recycled content.` }
            : { status: 'non_compliant' as ComplianceStatus, threshold: '≥ 60% circularity', detail: `Score of ${result.circularityScore}% does not meet BEE ESG minimum requirements.` };

    const eol = result.input.endOfLifeRecyclabilityPercent;
    const euDpp = eol >= 80
        ? { status: 'compliant' as ComplianceStatus, threshold: '≥ 80% EoL recyclability', detail: `EoL recyclability of ${eol}% meets EU DPP data completeness requirements (effective 2026).` }
        : eol >= 65
            ? { status: 'at_risk' as ComplianceStatus, threshold: '≥ 80% EoL recyclability', detail: `EoL recyclability of ${eol}% is below the EU DPP recommended threshold.` }
            : { status: 'non_compliant' as ComplianceStatus, threshold: '≥ 80% EoL recyclability', detail: `EoL recyclability of ${eol}% does not satisfy EU Digital Product Passport requirements.` };

    const wd = result.input.wasteDiversionRatePercent;
    const eprEcodesign = wd >= 75
        ? { status: 'compliant' as ComplianceStatus, threshold: '≥ 75% waste diversion', detail: `Waste diversion of ${wd}% meets EU Ecodesign Regulation requirements.` }
        : wd >= 55
            ? { status: 'at_risk' as ComplianceStatus, threshold: '≥ 75% waste diversion', detail: `Waste diversion of ${wd}% is below the EU EPR requirement.` }
            : { status: 'non_compliant' as ComplianceStatus, threshold: '≥ 75% waste diversion', detail: `Waste diversion of ${wd}% does not meet Extended Producer Responsibility standards.` };

    const statuses = [cbam.status, esgBee.status, euDpp.status, eprEcodesign.status];
    const overallStatus: ComplianceStatus = statuses.every(s => s === 'compliant') ? 'compliant'
        : statuses.some(s => s === 'non_compliant') ? 'non_compliant' : 'at_risk';

    return { cbam, esgBee, euDpp, eprEcodesign, overallStatus };
}
