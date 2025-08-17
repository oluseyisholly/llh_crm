'use client';

import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Input } from '@packages/ui';
import { Table } from '@tanstack/react-table';
import { FunnelIcon, X } from 'lucide-react';
import { transactionFilters, type InvestorFilter } from './investor-filters';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface DataTableToolbarProps<TData> {
    table: Table<TData>;
    onAddTransactionClick?: () => void;
}

export function TransactionTableToolbar<TData>({ table, onAddTransactionClick }: DataTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0;
    const [isOpen, setOpen] = useState(false);

    const router = useRouter();

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-stretch flex-1 gap-2 sm:flex-row sm:items-center">
                <Input
                    id="search"
                    placeholder="Search Transaction..."
                    value={table.getState().globalFilter ?? ''}
                    onChange={(event) => table.setGlobalFilter(event.target.value)}
                    className="h-11 w-full sm:w-[150px] lg:w-[250px]"
                    aria-label="Search users by name, email, or other attributes"
                />

                <div className="flex items-center w-full gap-2 sm:w-auto" role="group" aria-label="Filter controls">
                    {transactionFilters.map((filter: InvestorFilter) => {
                        const column = table.getColumn(filter.columnKey);
                        const value = column?.getFilterValue() as string;

                        return (
                            <DropdownMenu key={filter.columnKey}>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-8 border-dashed"
                                        aria-label={
                                            value
                                                ? `Filter by ${filter.label}: ${value}. Click to change.`
                                                : `Filter by ${filter.label}`
                                        }
                                    >
                                        <FunnelIcon className="w-3 h-3" aria-hidden="true" />
                                        {value ? `${filter.label}: ${value}` : filter.label}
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
            </div>
        </div>
    );
}
