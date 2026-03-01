
import React from 'react';
import { CURRENCY_SYMBOL } from '@/lib/simulator/constants';
import {
    Layers,
    Recycle,
    Handshake,
    Zap,
    Truck,
    Tag,
    MapPin,
    Map as MapIcon,
    Globe,
    Wind,
    Flame,
    PlugZap,
    Sun,
    TrainFront,
    Ship,
    Plane,
    TrendingDown,
    LayoutGrid,
    Bolt,
    MapPinned
} from 'lucide-react';
import styles from './Simulator.module.css';

interface InputsPanelProps {
    state: any;
    results: any;
    updateState: (key: string, value: any) => void;
    updateBatch: (value: string) => void;
    updateUnit: (unit: 'tonnes' | 'kg') => void;
    updateDistance: (value: string) => void;
    updateCarbonPrice: (value: string) => void;
}

export default function InputsPanel({
    state,
    results,
    updateState,
    updateBatch,
    updateUnit,
    updateDistance,
    updateCarbonPrice
}: InputsPanelProps) {

    const metalColors: Record<string, { symbol: string, hex: string }> = {
        aluminum: { symbol: 'Al', hex: '#CCCCCC' },
        copper: { symbol: 'Cu', hex: '#B87333' },
        brass: { symbol: 'Br', hex: '#D4A373' },
        iron: { symbol: 'Fe', hex: '#4A4A4A' },
        zinc: { symbol: 'Zn', hex: '#A8A9AD' },
        lead: { symbol: 'Pb', hex: '#6B6B6B' },
        nickel: { symbol: 'Ni', hex: '#C0C0C0' },
        titanium: { symbol: 'Ti', hex: '#878E8F' },
        tin: { symbol: 'Sn', hex: '#CACBCE' },
        chromium: { symbol: 'Cr', hex: '#C3C8CC' },
        magnesium: { symbol: 'Mg', hex: '#D5CCBB' },
        cobalt: { symbol: 'Co', hex: '#3F1B70' },
        lithium: { symbol: 'Li', hex: '#D5D5E8' },
        manganese: { symbol: 'Mn', hex: '#6D3C3C' },
        silicon: { symbol: 'Si', hex: '#BEBEBE' }
    };

    const handleRecycleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateState('recycled', parseInt(e.target.value));
    };

    return (
        <div className={styles.inputsPanel}>
            {/* Metal & Batch */}
            <div className={styles.inputCard} id="card-metal">
                <div className={styles.inputCardHeader}>
                    <div className={styles.cardIcon}><Layers size={20} /></div>
                    <div>
                        <h3>Metal & Batch</h3>
                        <p>Select the material and production quantity</p>
                    </div>
                </div>
                <div className={styles.fieldGroup}>
                    <label>Metal Type</label>
                    <div className={styles.metalSelectorGrid}>
                        {Object.entries(metalColors).map(([metalKey, metalData]) => (
                            <button
                                key={metalKey}
                                className={`${styles.metalButton} ${state.metal === metalKey ? styles.selected : ''}`}
                                onClick={() => updateState('metal', metalKey)}
                                style={{
                                    background: state.metal === metalKey
                                        ? metalData.hex
                                        : `linear-gradient(135deg, ${metalData.hex}20 0%, ${metalData.hex}05 100%)`,
                                    borderColor: state.metal === metalKey ? metalData.hex : 'transparent',
                                    color: state.metal === metalKey ? '#fff' : 'inherit'
                                } as React.CSSProperties}
                                title={metalKey.charAt(0).toUpperCase() + metalKey.slice(1)}
                            >
                                <span className={styles.metalSymbol}>{metalData.symbol}</span>
                                <span className={styles.metalName}>{metalKey.charAt(0).toUpperCase() + metalKey.slice(1)}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className={styles.fieldGroup} style={{ marginTop: '20px' }}>
                    <label>Batch Size</label>
                    <div className={styles.inputRow}>
                        <input
                            type="number"
                            id="batchSize"
                            value={state.batch}
                            min="1"
                            max="100000"
                            placeholder="e.g. 100"
                            onChange={(e) => updateBatch(e.target.value)}
                        />
                        <div className={styles.unitToggle}>
                            <button
                                className={`${styles.unitBtn} ${state.unit === 'tonnes' ? styles.active : ''}`}
                                onClick={() => updateUnit('tonnes')}
                            >
                                Tonnes
                            </button>
                            <button
                                className={`${styles.unitBtn} ${state.unit === 'kg' ? styles.active : ''}`}
                                onClick={() => updateUnit('kg')}
                            >
                                kg
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recycled Content */}
            <div className={styles.inputCard} id="card-recycled">
                <div className={styles.inputCardHeader}>
                    <div className={`${styles.cardIcon} ${styles.green}`}><Recycle size={20} /></div>
                    <div>
                        <h3>Recycled Content</h3>
                        <p>% of material sourced from recycled streams</p>
                    </div>
                </div>
                <div className={styles.sliderField}>
                    <div className={styles.sliderLabels}>
                        <span>Virgin</span>
                        <span className={styles.sliderValDisplay}>{state.recycled}%</span>
                        <span>Full Recycled</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={state.recycled}
                        onChange={handleRecycleChange}
                        className={`${styles.ecoSlider} ${styles.greenSlider}`}
                        style={{ '--val': `${state.recycled}%` } as React.CSSProperties}
                    />
                    <div className={styles.sliderMarks}>
                        <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
                    </div>
                </div>
                <div className={styles.recycledImpact}>
                    <div className={styles.impactPill}>
                        <TrendingDown size={14} />
                        <span>–{results?.recyclePctDrop || 0}% vs virgin baseline</span>
                    </div>
                </div>
            </div>

            {/* Supplier */}
            <div className={styles.inputCard} id="card-supplier">
                <div className={styles.inputCardHeader}>
                    <div className={`${styles.cardIcon} ${styles.orange}`}><Handshake size={20} /></div>
                    <div>
                        <h3>Supplier Location</h3>
                        <p>Where are your raw materials sourced?</p>
                    </div>
                </div>
                <div className={styles.optionCards} id="supplierOptions">
                    <div
                        className={`${styles.optionCard} ${state.supplier === 'local' ? styles.selected : ''}`}
                        onClick={() => updateState('supplier', 'local')}
                    >
                        <MapPin size={20} className="mb-1 mx-auto block" />
                        <strong>Local</strong>
                        <span>&lt; 100 km</span>
                    </div>
                    <div
                        className={`${styles.optionCard} ${state.supplier === 'regional' ? styles.selected : ''}`}
                        onClick={() => updateState('supplier', 'regional')}
                    >
                        <MapIcon size={20} className="mb-1 mx-auto block" />
                        <strong>Regional</strong>
                        <span>100–500 km</span>
                    </div>
                    <div
                        className={`${styles.optionCard} ${state.supplier === 'international' ? styles.selected : ''}`}
                        onClick={() => updateState('supplier', 'international')}
                    >
                        <Globe size={20} className="mb-1 mx-auto block" />
                        <strong>International</strong>
                        <span>&gt; 500 km</span>
                    </div>
                </div>
            </div>

            {/* Energy Source */}
            <div className={styles.inputCard} id="card-energy">
                <div className={styles.inputCardHeader}>
                    <div className={`${styles.cardIcon} ${styles.yellow}`}><Zap size={20} /></div>
                    <div>
                        <h3>Energy Source</h3>
                        <p>Primary energy mix for production</p>
                    </div>
                </div>
                <div className={styles.energyGrid} id="energyOptions">
                    <div
                        className={`${styles.energyCard} ${state.energy === 'coal' ? styles.selected : ''}`}
                        onClick={() => updateState('energy', 'coal')}
                    >
                        <Flame size={20} className="mb-1 mx-auto block" />
                        <strong>Coal</strong>
                        <span className={`${styles.energyTag} ${styles.bad}`}>High CO₂</span>
                    </div>
                    <div
                        className={`${styles.energyCard} ${state.energy === 'gas' ? styles.selected : ''}`}
                        onClick={() => updateState('energy', 'gas')}
                    >
                        <Wind size={20} className="mb-1 mx-auto block" />
                        <strong>Natural Gas</strong>
                        <span className={`${styles.energyTag} ${styles.mid}`}>Medium</span>
                    </div>
                    <div
                        className={`${styles.energyCard} ${state.energy === 'mixed' ? styles.selected : ''}`}
                        onClick={() => updateState('energy', 'mixed')}
                    >
                        <PlugZap size={20} className="mb-1 mx-auto block" />
                        <strong>Mixed Grid</strong>
                        <span className={`${styles.energyTag} ${styles.mid}`}>Average</span>
                    </div>
                    <div
                        className={`${styles.energyCard} ${state.energy === 'renewable' ? styles.selected : ''}`}
                        onClick={() => updateState('energy', 'renewable')}
                    >
                        <Sun size={20} className="mb-1 mx-auto block" />
                        <strong>Renewable</strong>
                        <span className={`${styles.energyTag} ${styles.good}`}>Low CO₂</span>
                    </div>
                </div>
            </div>

            {/* Transport */}
            <div className={styles.inputCard} id="card-transport">
                <div className={styles.inputCardHeader}>
                    <div className={`${styles.cardIcon} ${styles.brown}`}><Truck size={20} /></div>
                    <div>
                        <h3>Transport Mode</h3>
                        <p>How is material moved to your facility?</p>
                    </div>
                </div>
                <div className={`${styles.optionCards} ${styles.four}`} id="transportOptions">
                    <div
                        className={`${styles.optionCard} ${state.transport === 'truck' ? styles.selected : ''}`}
                        onClick={() => updateState('transport', 'truck')}
                    >
                        <Truck size={18} className="mb-1 mx-auto block" />
                        <strong>Truck</strong>
                        <span>Road</span>
                    </div>
                    <div
                        className={`${styles.optionCard} ${state.transport === 'rail' ? styles.selected : ''}`}
                        onClick={() => updateState('transport', 'rail')}
                    >
                        <TrainFront size={18} className="mb-1 mx-auto block" />
                        <strong>Rail</strong>
                        <span>Efficient</span>
                    </div>
                    <div
                        className={`${styles.optionCard} ${state.transport === 'ship' ? styles.selected : ''}`}
                        onClick={() => updateState('transport', 'ship')}
                    >
                        <Ship size={18} className="mb-1 mx-auto block" />
                        <strong>Ship</strong>
                        <span>Sea</span>
                    </div>
                    <div
                        className={`${styles.optionCard} ${state.transport === 'air' ? styles.selected : ''}`}
                        onClick={() => updateState('transport', 'air')}
                    >
                        <Plane size={18} className="mb-1 mx-auto block" />
                        <strong>Air</strong>
                        <span>High CO₂</span>
                    </div>
                </div>
                <div className={styles.sliderField} style={{ marginTop: '16px' }}>
                    <div className={styles.sliderLabels}>
                        <span>Distance</span>
                        <span className={styles.sliderValDisplay}>{state.distance.toLocaleString()} km</span>
                    </div>
                    <input
                        type="range"
                        min="50"
                        max="10000"
                        step="50"
                        value={state.distance}
                        onChange={(e) => updateDistance(e.target.value)}
                        className={`${styles.ecoSlider} ${styles.brownSlider}`}
                        style={{ '--val': `${((state.distance - 50) / 9950) * 100}%` } as React.CSSProperties}
                    />
                    <div className={styles.sliderMarks}>
                        <span>50</span><span>2,500</span><span>5,000</span><span>7,500</span><span>10,000 km</span>
                    </div>
                </div>
            </div>

            {/* Carbon Price */}
            <div className={styles.inputCard} id="card-carbon">
                <div className={styles.inputCardHeader}>
                    <div className={`${styles.cardIcon} ${styles.purple}`}><Tag size={20} /></div>
                    <div>
                        <h3>Carbon Price</h3>
                        <p>Current or expected carbon tax in your region</p>
                    </div>
                </div>
                <div className={styles.sliderField}>
                    <div className={styles.sliderLabels}>
                        <span>Low</span>
                        <span className={styles.sliderValDisplay}>{CURRENCY_SYMBOL}{state.carbonPrice} / tonne CO₂</span>
                        <span>High</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="300"
                        value={state.carbonPrice}
                        onChange={(e) => updateCarbonPrice(e.target.value)}
                        className={`${styles.ecoSlider} ${styles.purpleSlider}`}
                        style={{ '--val': `${(state.carbonPrice / 300) * 100}%` } as React.CSSProperties}
                    />
                </div>
            </div>
        </div>
    );
}
