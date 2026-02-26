export type MetalType = 'aluminium' | 'copper' | 'steel' | 'titanium' | 'zinc';
export type EnergySource = 'coal' | 'gas' | 'hydro' | 'solar' | 'wind' | 'grid_mix';
export type Grade = 'A' | 'B' | 'C' | 'D' | 'F';
export type ComplianceStatus = 'compliant' | 'at_risk' | 'non_compliant';

export interface MetalBatch {
  metalType: MetalType;
  recycledContentPercent: number;
  energySource: EnergySource;
  transportDistanceKm: number;
  productionVolumeTonnes: number;
  endOfLifeRecyclabilityPercent: number;
  wasteDiversionRatePercent: number;
  renewableEnergySharePercent: number;
  aiFilledFields: string[];
}

export interface AssessmentResult {
  batchId: string;
  timestamp: string;
  input: MetalBatch;
  carbonScore: number;
  circularityScore: number;
  carbonVsBenchmarkPercent: number;
  circularityVsBenchmarkPercent: number;
  grade: Grade;
}

export interface ComplianceResult {
  cbam:         { status: ComplianceStatus; threshold: string; detail: string };
  esgBee:       { status: ComplianceStatus; threshold: string; detail: string };
  euDpp:        { status: ComplianceStatus; threshold: string; detail: string };
  eprEcodesign: { status: ComplianceStatus; threshold: string; detail: string };
  overallStatus: ComplianceStatus;
}
