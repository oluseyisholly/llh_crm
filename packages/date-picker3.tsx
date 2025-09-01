'use client';

import * as React from 'react';
import { Button } from './button';
import { Label } from './label';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { ChevronDownIcon } from 'lucide-react';
import { Calendar } from '@llh/components/ui/calendar';
import { DateRange } from 'react-day-picker';

export function Calendar23({
    className,
    htmlFor,
    onValueChange,
    placeholder,
    showIcon,
    open: externalOpen,
    onOpenChange: externalOnOpenChange,
    value
}: Readonly<{
    className: string;
    htmlFor: string;
    onValueChange?: (value: Date | undefined | DateRange) => void;
    placeholder: string;
    showIcon: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    value?: undefined | DateRange;
}>) {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const [clickCount, setClickCount] = React.useState(0); // ✅ track clicks for range

    console.log(value);

    const handleSelect = (selected: Date | DateRange | undefined) => {
        setClickCount((prev) => prev + 1);

        // ✅ only close after 2 clicks (from & to)
        if (clickCount + 1 >= 2) {
            setInternalOpen(false);
            setClickCount(0); // reset for next open
            onValueChange?.(selected);
        }
    };

    return (
        <div className="flex flex-col">
            <Label htmlFor={htmlFor}></Label>
            <Popover open={internalOpen} onOpenChange={() => setInternalOpen(!internalOpen)}>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        id="date"
                        className={`text-left font-normal w-30 py-5 border border-[#EDEFF3] flex justify-between ${className}`}
                    >
                        {placeholder}
                        {showIcon && <ChevronDownIcon />}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 mr-4 overflow-hidden" align="start">
                    <Calendar
                        mode={'range'}
                        numberOfMonths={2}
                        selected={value}
                        captionLayout="dropdown"
                        onSelect={handleSelect}
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
}
