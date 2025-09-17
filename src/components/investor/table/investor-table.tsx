'use client';

import { Dict } from '@packages/types';
import { Dispatch, memo, SetStateAction, useCallback, useMemo, useState } from 'react';
import { InvestorTableToolbar } from './investor-table-toolbar';
import {
    Row,
    SortingState,
    useReactTable,
    getCoreRowModel,
    VisibilityState,
    getSortedRowModel,
    ColumnFiltersState,
    getFacetedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getFacetedUniqueValues
} from '@tanstack/react-table';
import { IconLoader2 } from '@tabler/icons-react';
import { investorTableColumns } from './investor-table-columns';
import { DataTable, DataTablePagination } from '@llh/components/_shared';

interface InvestorTableProps {
    className?: string;
    data: Dict[];
    onDeleteInvestor?: (investor) => void;
    onEditInvestor?: (investor) => void;
    onAddInvestor?: () => void;

    // Dialog and modal for investor
    deleteDialogOpen?: boolean;
    isLoading?: boolean;

    investorToDelete?: Dict | null;
    onDeleteDialogClose?: () => void;
    onConfirmDelete?: () => Promise<void>;

    investorToEdit?: Dict;
    onInvestorSubmit?: (investor: Partial<Dict>) => Promise<void>;

    showcaseOpen?: boolean;
    investorToShowCase?: Dict | null;
    onShowcaseClose?: () => void;
    onViewInvestorDetails?: (investor) => void;
    setSearch: Dispatch<SetStateAction<string>>;
    setFilter?: Dispatch<SetStateAction<Record<string, any>>>;
    filter?: Record<string, any>;
    onFilter?: () => void;
}

export const InvestorTable = memo(function InvestorTable({
    className,
    data,
    onDeleteInvestor,
    onEditInvestor,
    onAddInvestor,
    onViewInvestorDetails,
    isLoading,
    setSearch,
    setFilter,
    filter,
    onFilter
}: InvestorTableProps) {
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    // Memoize the global filter function
    const globalFilterFn = useCallback((row: Row<Dict>, _columnId: string, filterValue: string) => {
        const search = filterValue.toLowerCase();
        return ['investorName', 'phoneNumber', 'agentName', 'accountNumber'].some((key) => {
            const value = row.getValue(key);
            return typeof value === 'string' && value.toLowerCase().includes(search);
        });
    }, []);

    const columns = useMemo(
        () => investorTableColumns(onDeleteInvestor, onEditInvestor, onViewInvestorDetails),
        [onDeleteInvestor, onEditInvestor, onViewInvestorDetails]
    );

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnVisibility,
            rowSelection,
            columnFilters,
            globalFilter
        },
        onGlobalFilterChange: setGlobalFilter,
        initialState: {
            pagination: {
                pageSize: 10
            }
        },
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        globalFilterFn
    });

    return (
        <section className={`${className} w-full font-inter`}>
            <div className="w-full border p-6 bg-white  rounded-[8px] shadow-investor">
                <p className="text-2xl leading-[100%] font-[600]">Investors</p>
                <div className="flex flex-col mt-[20px] gap-4">
                    <section aria-label="Investor table controls">
                        <InvestorTableToolbar
                            filter={filter}
                            setFilter={setFilter}
                            onFilter={onFilter}
                            setSearch={setSearch}
                            table={table}
                            onAddInvestorClick={onAddInvestor}
                        />
                    </section>

                    <section aria-label="Investor data table" className={`${isLoading ? 'flex justify-center' : ''}`}>
                        {isLoading ? (
                            <IconLoader2 className="mr-2  h-10 w-10 animate-spin" />
                        ) : (
                            <DataTable table={table} onClick={onViewInvestorDetails} />
                        )}
                    </section>

                    <section aria-label="Pagination">
                        <DataTablePagination table={table} />
                    </section>
                </div>
            </div>
        </section>
    );
});

export default InvestorTable;
