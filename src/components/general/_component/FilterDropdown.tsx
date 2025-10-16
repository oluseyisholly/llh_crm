'use client';
import { Phase } from '@llh/types/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

interface FilterDropdownProps {
    value: string;
    options: string[] | Phase[];
    placeholder: string;
    onChange: (value: string) => void;
    isFilterOptionsString?: boolean;
}

export default function FilterDropdown({
    value,
    options,
    placeholder,
    onChange,
    isFilterOptionsString = true
}: FilterDropdownProps) {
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
                <SelectItem key={'All'} value={'All'}>
                    {'All'}
                </SelectItem>
                {isFilterOptionsString
                    ? (options as string[]).map((opt) => (
                          <SelectItem key={opt} value={opt}>
                              {opt}
                          </SelectItem>
                      ))
                    : (options as Phase[]).map((opt) => (
                          <SelectItem key={opt.id} value={opt.id}>
                              {opt.title}
                          </SelectItem>
                      ))}
            </SelectContent>
        </Select>
    );
}
