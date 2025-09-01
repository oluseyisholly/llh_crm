'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

interface FilterProps {
    filterOptions?: string[];
    handleSelectOptions: (item: string) => void;
    selectedOption: string;
}

export default function Filter({ filterOptions = [], handleSelectOptions, selectedOption }: FilterProps) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setOpen(false);
    }, [selectedOption]);

    return (
        <div className="relative inline-block w-full">
            {/* Filter Button */}
            <div
                onClick={() => setOpen(!open)}
                className="flex items-center text-center border rounded-[8px] py-[6px] w-full px-4 gap-2 hover:bg-gray-100 transition-all cursor-pointer shadow-sm"
            >
                <Image src="/images/Filters-lines.svg.svg" alt="bar" width={15} height={15} />
                <p className="hidden sm:block text-[14px]">{selectedOption ? selectedOption : 'Filters'}</p>
            </div>

            {/* Invisible Backdrop */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/0 z-10" // transparent backdrop
                />
            )}

            {/* Dropdown */}
            {open && (
                <div className="absolute mt-2 w-48 bg-white border rounded-lg shadow-lg right-0 z-10">
                    <ul className="py-2 text-sm text-gray-700">
                        <li
                            onClick={() => handleSelectOptions('')}
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer capitalize"
                        >
                            all
                        </li>

                        {filterOptions.map((item) => (
                            <li
                                key={item}
                                onClick={() => handleSelectOptions(item)}
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer capitalize"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
