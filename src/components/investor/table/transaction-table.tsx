'use client';

import { Dict } from '@packages/types';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { InvestorTableToolbar } from './investor-table-toolbar';
import {
    ColumnFiltersState,
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    Row,
    SortingState,
    useReactTable,
    VisibilityState
} from '@tanstack/react-table';
import { TransactionTableColumns } from './transaction-table-column';
import { DataTable, DataTablePagination } from '@llh/components/_shared';
import { Skeleton } from '@packages/ui';
import { TransactionTableToolbar } from './transaction-table-toolbar';
import { IconLoader2 } from '@tabler/icons-react';

type investorType = {
    id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    agent: string;
    status: 'Paid-Fully' | 'Paid-Part' | 'Default';
};

interface TransactionTableProps {
    data: Dict[];
    onDeleteTransaction?: (transaction) => void;
    onEditTransaction?: (transaction) => void;
    onAddTransaction?: () => void;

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
    onViewTransactionDetails?: (investor) => void;
}

export const TransactionTable = memo(function TransactionTable({
    data,
    onDeleteTransaction,
    onEditTransaction,
    onAddTransaction,
    onViewTransactionDetails,
    isLoading
}: TransactionTableProps) {
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    useEffect(() => {
        console.log('isLoading: ', isLoading);
    });
    // Memoize the global filter function
    const globalFilterFn = useCallback((row: Row<Dict>, _columnId: string, filterValue: string) => {
        const search = filterValue.toLowerCase();
        return ['trxId', 'investorName', 'district', 'amount', 'plotSize'].some((key) => {
            const value = row.getValue(key);
            return typeof value === 'string' && value.toLowerCase().includes(search);
        });
    }, []);

    const columns = useMemo(
        () => TransactionTableColumns(onDeleteTransaction, onEditTransaction, onViewTransactionDetails),
        [onDeleteTransaction, onEditTransaction, onViewTransactionDetails]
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
        <div className="flex flex-col mt-[40px] gap-4">
            <section aria-label="Transaction table controls">
                <TransactionTableToolbar table={table} onAddTransactionClick={onAddTransaction} />
            </section>

            <section aria-label="Transaction data table" className={`${isLoading ? 'flex justify-center' : ''}`}>
                {isLoading ? (
                    <IconLoader2 className="mr-2  h-10 w-10 animate-spin" />
                ) : (
                    <DataTable table={table} onClick={onViewTransactionDetails} />
                )}
            </section>

            <section aria-label="Pagination">
                <DataTablePagination table={table} />
            </section>
        </div>
    );
});

export default TransactionTable;
