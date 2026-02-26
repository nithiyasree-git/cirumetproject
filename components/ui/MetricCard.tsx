'use client';

import { ReactNode } from 'react';

interface MetricCardProps {
    value: string | ReactNode;
    label: string;
    rotation?: number;
    className?: string;
}

export default function MetricCard({ value, label, rotation = 0, className = '' }: MetricCardProps) {
    return (
        <div
            className={`bg-bg-secondary border border-border rounded-lg p-7 shadow-card hover:-translate-y-1 hover:shadow-hover transition-all duration-300 ${className}`}
            style={{ transform: `rotate(${rotation}deg)` }}
        >
            <div className="font-serif text-4xl text-text-primary mb-2">
                {value}
            </div>
            <div className="text-text-secondary text-sm font-medium">
                {label}
            </div>
        </div>
    );
}
