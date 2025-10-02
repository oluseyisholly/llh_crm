'use client';
import React, { useRef, useState } from 'react';
import { cn } from '@packages/utils/cn';

interface VerificationCodeInputProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    disabled?: boolean;
}

export const VerificationCodeInput: React.FC<VerificationCodeInputProps> = ({ value, onChange, error, disabled = false }) => {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [focusedIndex, setFocusedIndex] = useState<number>(-1);

    const handleCodeChange = (text: string, index: number) => {
        const newValue = value.split('');
        newValue[index] = text;
        const newCode = newValue.join('');

        onChange(newCode);

        // Auto-focus next input
        if (text && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !value[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleFocus = (index: number) => {
        setFocusedIndex(index);
    };

    const handleBlur = () => {
        setFocusedIndex(-1);
    };

    return (
        <div className="space-y-2">
            <div className="flex gap-2">
                {Array.from({ length: 4 }, (_, index) => (
                    <input
                        key={index}
                        ref={(ref) => {
                            inputRefs.current[index] = ref;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={value[index] || ''}
                        onChange={(e) => handleCodeChange(e.target.value, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        onFocus={() => handleFocus(index)}
                        onBlur={handleBlur}
                        disabled={disabled}
                        className={cn(
                            'h-[56px] w-[85px] text-[#5F6B7A] border border-gray-300 bg-white text-center text-xl font-semibold focus:border-[#1a5f7a] focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]/20 disabled:opacity-50',
                            focusedIndex === index && 'border-[#1a5f7a] ring-2 ring-[#1a5f7a]/20',
                            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        )}
                    />
                ))}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
};
