'use client';
import React from 'react';

interface ProgressProps {
    current: number;
    total: number;
}

export const Progress: React.FC<ProgressProps> = ({ current, total }) => {
    const percentage = Math.max(0, Math.min(100, Math.round((current / total) * 100)));
    let title = '';
    if (current === 1) {
        title = 'Director (1) information';
    } else if (current === 2) {
        title = 'Bank Details';
    } else if (current === 3) {
        title = 'Director (1) Document';
    }
    return (
        <div className="w-full">
            <div className="flex items-center gap-3 mb-2">
                <div className="flex-1">
                    <div className="h-2 w-full bg-[#D7E9ED] rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#80BFBF] transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                </div>
                <span className="text-xs text-[#6D7786] whitespace-nowrap">
                    {current} of {total}
                </span>
            </div>
            <div className="text-[#1B1E21] font-semibold">{title}</div>
        </div>
    );
};

