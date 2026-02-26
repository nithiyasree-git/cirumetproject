'use client';

import { motion } from 'framer-motion';

interface ScoreGaugeProps {
    value: number;
    max?: number;
    unit: string;
    color: 'green' | 'copper' | 'red';
    size?: number;
    label?: string;
}

const colorMap = {
    green: 'var(--color-green-mid)',
    copper: 'var(--color-copper)',
    red: 'var(--color-score-poor)',
};

export default function ScoreGauge({ value, max = 100, unit, color, size = 180, label }: ScoreGaugeProps) {
    const strokeWidth = 10;
    const radius = size / 2 - strokeWidth * 2;
    const circumference = 2 * Math.PI * radius;

    // Calculate offset (prevent negative max/value issues)
    const normalizedValue = Math.min(Math.max(value, 0), max);
    const strokeDashoffset = circumference - (normalizedValue / max) * circumference;

    return (
        <div className="relative flex flex-col items-center justify-center">
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="transform -rotate-90"
            >
                {/* Track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="var(--color-bg-secondary)"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                />

                {/* Progress */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={colorMap[color]}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                />
            </svg>

            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-serif text-5xl text-text-primary">
                    {value % 1 !== 0 ? value.toFixed(1) : value}
                </span>
                <span className="text-text-muted text-sm max-w-[80px] leading-tight mt-1">
                    {unit}
                </span>
            </div>

            {label && (
                <div className="absolute -bottom-6 text-sm text-text-secondary font-medium">
                    {label}
                </div>
            )}
        </div>
    );
}
