
import React from 'react';
import SimulatorMain from '@/components/simulator/SimulatorMain';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'What-If Simulator | CircuMet',
    description: 'Test sustainability choices before production. Real-time carbon, circularity, and cost modeling.',
};

export default function SimulatorPage() {
    return (
        <main className="pt-20 min-h-screen bg-bg-primary overflow-x-hidden">
            <SimulatorMain />
        </main>
    );
}
