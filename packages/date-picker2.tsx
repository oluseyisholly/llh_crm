'use client';

import * as React from 'react';
import { Button } from './button';
import { Label } from './label';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { ChevronDownIcon } from 'lucide-react';
import { Calendar } from '@llh/components/ui/calendar';

export function Calendar22({
    className,
    htmlFor,
    onValueChange,
    placeholder,
    showIcon,
    open: externalOpen,
    onOpenChange: externalOnOpenChange,
    value // ✅ new
}: Readonly<{
    className: string;
    htmlFor: string;
    onValueChange?: (value: Date | undefined) => void;
    placeholder: string;
    showIcon: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    value?: Date | undefined; // ✅ new
}>) {
    const [internalOpen, setInternalOpen] = React.useState(false);
    const [internalDate, setInternalDate] = React.useState<Date | undefined>(undefined);

    // Use controlled value if provided, else fall back to internal
    const date = value !== undefined ? value : internalDate;

    const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
    const handleOpenChange = externalOnOpenChange || setInternalOpen;

    const handleSelect = (selectedDate: Date | undefined) => {
        setInternalDate(selectedDate); // keep internal updated too
        handleOpenChange(false);
        onValueChange?.(selectedDate);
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
                        {date ? date.toLocaleDateString() : placeholder}
                        {showIcon && <ChevronDownIcon />}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 mr-4 overflow-hidden" align="start">
                    <Calendar mode="single" selected={date} captionLayout="dropdown" onSelect={handleSelect} />
                </PopoverContent>
            </Popover>
        </div>
    );
}
