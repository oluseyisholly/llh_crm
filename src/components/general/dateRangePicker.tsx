"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface DateRangePickerProps {
  onChange: (range: { startDate: Date | null; endDate: Date | null }) => void;
  showLabel?: boolean
}

export default function CustomDateRangePicker({ onChange, showLabel = true }: DateRangePickerProps) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const handleChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
    onChange({ startDate: start, endDate: end });
  };

  return (
    <div className="w-full flex flex-col gap-2">
      {showLabel && <label className="text-sm font-medium text-gray-600">Select Date Range</label>}
      <DatePicker
        selected={startDate}
        onChange={handleChange}
        startDate={startDate}
        endDate={endDate}
        selectsRange
        isClearable
        dateFormat="dd/MM/yyyy"
        placeholderText="Choose date range"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 text-sm"
      />
    </div>
  );
}
