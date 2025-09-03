'use client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import React from 'react';

interface FilterDropdownProps {
    value: string;
    options: string[];
    placeholder: string;
    onChange: (value: string) => void;
}

export default function FilterDropdown({ value, options, placeholder, onChange }: FilterDropdownProps) {
    return (
        <Select
            // disabled={disabled}
            value={value}
            onValueChange={(value) => onChange(value)}
        >
            <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent className="w-full">
                {options.map((opt) => {
                    const val = String(opt);
                    return (
                        <SelectItem key={val} value={val}>
                            {val}
                        </SelectItem>
                    );
                })}
            </SelectContent>
        </Select>
    );
}
