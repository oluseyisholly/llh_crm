'use client';

import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Input } from '@packages/ui';
import { Table } from '@tanstack/react-table';
import { FunnelIcon, X } from 'lucide-react';
import { investorFilters, type InvestorFilter } from './investor-filters';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface DataTableToolbarProps<TData> {
    table: Table<TData>;
    onAddInvestorClick?: () => void;
}

export function InvestorTableToolbar<TData>({ table }: DataTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0;
    const [isOpen, setOpen] = useState(false);

    const router = useRouter();

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-stretch flex-1 gap-2 sm:flex-row sm:items-center">
                <Input
                    id="search"
                    label='Search'
                    placeholder="Search investor..."
                    value={table.getState().globalFilter ?? ''}
                    onChange={(event) => table.setGlobalFilter(event.target.value)}
                    className="h-11 w-full sm:w-[150px] lg:w-[250px]"
                    aria-label="Search users by name, email, or other attributes"
                />
            </div>
            <div className="flex gap-4 flex-wrap">
                <div
                    className="flex items-center w-full gap-2 h-11 sm:w-auto"
                    role="group"
                    aria-label="Filter controls"
                >
                    {investorFilters.map((filter: InvestorFilter) => {
                        const column = table.getColumn(filter.columnKey);
                        const value = column?.getFilterValue() as string;

                        const displayVlaue = filter.options.find(option => option.value === value);

                        return (
                            <DropdownMenu key={filter.columnKey}>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-[100px] border-dashed h-11"
                                        aria-label={
                                            value
                                                ? `Filter by ${filter.label}: ${value}. Click to change.`
                                                : `Filter by ${filter.label}`
                                        }
                                    >
                                        <FunnelIcon className="w-3 h-3 mr-2" aria-hidden="true" />
                                        {value ? `${displayVlaue?.label}` : filter.label}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" aria-label={`${filter.label} filter options`}>
                                    {filter.options.map((option) => (
                                        <DropdownMenuItem
                                            key={option.value}
                                            onClick={() => column?.setFilterValue(option.value)}
                                            className="capitalize"
                                            aria-label={`Filter by ${option.label}`}
                                        >
                                            {option.label}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        );
                    })}

                    {isFiltered && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => table.resetColumnFilters()}
                            aria-label="Clear all filters"
                        >
                            Reset
                            <X className="w-4 h-4" aria-hidden="true" />
                        </Button>
                    )}
                </div>
                <div className="relative group">
                    <button className="h-10 sm:h-12 sm:w-[172px] w-[135px] [@media(min-width:680px)]:w-[150px] [@media(min-width:680px)]:h-11 bg-[#f2f4f4] cursor-pointer transition-all text-black text-[14px] [@media(min-width:680px)]:text-[16px] sm:text-[18px] font-medium   rounded-[8px] flex items-center justify-center border-[rgba(0,128,128,1)] border-[1px]">
                        <span>Export</span>
                    </button>
                </div>
                <div className="relative group">
                    <button
                        onClick={() => setOpen(!isOpen)}
                        className="h-10 sm:h-12 sm:w-[172px] w-[135px] [@media(min-width:680px)]:w-[150px] [@media(min-width:680px)]:h-11 bg-[rgba(0,128,128,1)] cursor-pointer transition-all text-white text-[14px] [@media(min-width:680px)]:text-[16px] sm:text-[18px] font-medium   rounded-[8px] flex items-center justify-center"
                    >
                        <span>Add Investor</span>
                    </button>
                    {isOpen && (
                        <div className=" absolute z-30 top-13 left-0 bg-white w-[180px] border-1 rounded-[8px] h-[110px] p-4 flex flex-col gap-3 shadow-dropdown">
                            <div
                                onClick={() => router.push('/investor/create?type=individual')}
                                className="text-[16px] font-semibold font-openSans text-[rgba(65,70,81,1)] px-2 py-1 rounded-[8px] border-[rgba(0,128,128,1)] cursor-pointer hover:ring-1 active:scale-90 transition-all"
                            >
                                As an Individual
                            </div>
                            <div
                                onClick={() => router.push('/investor/create?type=corporate')}
                                className="text-[16px] font-semibold font-openSans text-[rgba(65,70,81,1)] px-2 py-1 rounded-[8px] border-[rgba(0,128,128,1)] cursor-pointer hover:ring-1 active:scale-90 transition-all"
                            >
                                As a Corporate
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
