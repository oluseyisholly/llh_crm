'use client';

import * as React from 'react';
import { Button } from './button';
import { Label } from './label';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { ChevronDownIcon } from 'lucide-react';
import { Calendar } from '@llh/components/ui/calendar';
import { DateRange } from 'react-day-picker';

export function Calendar22({
    variant = 'single',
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
    value?: Date | undefined | DateRange;
    variant?: 'single' | 'range';
}>) {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const [internalDate, setInternalDate] = React.useState<Date | undefined | DateRange>(
        variant === 'range'
            ? {
                  from: new Date(), // Aug 1, 2025
                  to: new Date() // Aug 15, 2025
              }
            : undefined
    );
    const [clickCount, setClickCount] = React.useState(0); // ✅ track clicks for range

    const date = value !== undefined ? value : internalDate;
    const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            setClickCount(0); // ✅ reset counter when closing calendar
        }
        if (externalOnOpenChange) externalOnOpenChange(open);
        else setInternalOpen(open);
    };

    const handleSelect = (selected: Date | DateRange | undefined) => {
        setInternalDate(selected);

        console.log(selected);

        if (variant === 'single') {
            onValueChange?.(selected);
            handleOpenChange(false); // ✅ close immediately for single
        }

        if (variant === 'range') {
            setClickCount((prev) => prev + 1);

            // ✅ only close after 2 clicks (from & to)
            if (clickCount + 1 >= 2) {
                handleOpenChange(false);
                setClickCount(0); // reset for next open
                onValueChange?.(selected);
            }
        }
    };

    return (
        <div className="flex flex-col">
            <Label htmlFor={htmlFor}></Label>
            <Popover open={isOpen} onOpenChange={handleOpenChange}>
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
                        mode={variant as any}
                        numberOfMonths={variant === 'single' ? 1 : 2}
                        selected={date}
                        captionLayout="dropdown"
                        onSelect={handleSelect}
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
}
