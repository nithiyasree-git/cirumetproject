import type { Grade } from '@/lib/types';

interface GradeBadgeProps {
    grade: Grade;
    large?: boolean;
}

export default function GradeBadge({ grade, large = false }: GradeBadgeProps) {
    const styles: Record<Grade, string> = {
        A: 'bg-[#E8F5E8] text-[#1E6B1E]',
        B: 'bg-[#EEF7EC] text-[#2D7A27]',
        C: 'bg-copper-pale text-copper',
        D: 'bg-[#FDF0E8] text-[#C85A20]',
        F: 'bg-[#FDECEA] text-[#B83A2A]',
    };

    const baseStyle = styles[grade] || styles.C;

    if (large) {
        return (
            <div className={`flex items-center justify-center rounded-3xl w-40 h-40 ${baseStyle}`}>
                <span className="font-serif text-[96px] leading-none">{grade}</span>
            </div>
        );
    }

    return (
        <span className={`inline-flex items-center justify-center rounded-full font-serif font-medium px-4 py-1.5 text-lg ${baseStyle}`}>
            {grade}
        </span>
    );
}
