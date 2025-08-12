"use client";

import * as React from "react";
import { Button } from "./button";
import { Label } from "./label";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { ChevronDownIcon } from "lucide-react";
import { Calendar } from "@llh/components/ui/calendar";

export function Calendar22({
  className,
  htmlFor,
  onValueChange,
  placeholder,
  showIcon
}: Readonly<{
  className: string;
  htmlFor: string;
  onValueChange?: (value: Date | undefined) => void;
  placeholder: string;
  showIcon: boolean
}>) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  const handleSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    setOpen(false);
    if (onValueChange) {
      onValueChange(selectedDate);
    }
  };

  return (
    <div className="flex flex-col">
      <Label htmlFor={htmlFor} className=""></Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" id="date" className={`${className}`}>
            {date ? date.toLocaleDateString() : `${placeholder}`}
            {showIcon && <ChevronDownIcon />}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 overflow-hidden" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
