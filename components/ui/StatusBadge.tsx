import type { ComplianceStatus } from '@/lib/types';

interface StatusBadgeProps {
    status: ComplianceStatus;
    size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
    const config = {
        compliant: { bg: 'bg-[#E8F5E8]', text: 'text-[#1E6B1E]', label: '✅ COMPLIANT' },
        at_risk: { bg: 'bg-copper-pale', text: 'text-copper', label: '⚠️ AT RISK' },
        non_compliant: { bg: 'bg-[#FDECEA]', text: 'text-[#B83A2A]', label: '❌ NON-COMPLIANT' }
    };

    const { bg, text, label } = config[status];
    const padding = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

    return (
        <span className={`inline-flex items-center justify-center font-medium rounded-full tracking-wide ${bg} ${text} ${padding}`}>
            {label}
        </span>
    );
}
