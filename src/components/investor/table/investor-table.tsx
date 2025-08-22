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
import { investorTableColumns } from './investor-table-columns';
import { DataTable, DataTablePagination } from '@llh/components/_shared';
import { Skeleton } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';

type investorType = {
    id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    agent: string;
    status: 'Paid-Fully' | 'Paid-Part' | 'Default';
};

const investors: investorType[] = [
    {
        id: '1',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    },
    {
        id: '2',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Part'
    },
    {
        id: '3',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    },
    {
        id: '4',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Default'
    },
    {
        id: '5',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    },
    {
        id: '6',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Default'
    },
    {
        id: '7',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    }
];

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
}

export const InvestorTable = memo(function InvestorTable({
    className,
    data,
    onDeleteInvestor,
    onEditInvestor,
    onAddInvestor,
    onViewInvestorDetails,
    isLoading
}: InvestorTableProps) {
    const router = useRouter();
    const [isOpen, setOpen] = useState(false);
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
        return ['investorName', 'email', 'phoneNumber', 'agentName'].some((key) => {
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
        <section className={`${className} font-inter`}>
            <div className="w-full sm:max-w-[997px] border p-6 bg-white  rounded-[8px] shadow-investor">
                <p className="text-2xl leading-[100%] font-semibold">Investors</p>
                <div className="flex flex-col mt-[20px] gap-4">
                    <section aria-label="Investor table controls">
                        <InvestorTableToolbar table={table} onAddInvestorClick={onAddInvestor} />
                    </section>

                    <section aria-label="Investor data table" className={`${isLoading ? 'flex justify-center' : ''}`}>
                        {isLoading ? (
                            <IconLoader2 className="mr-2  h-10 w-10 animate-spin" />
                        ) : (
                            <DataTable table={table} onClick={onViewInvestorDetails} />
                        )}
                        {/* {isLoading ? <Skeleton /> : <DataTable table={table} onClick={onViewInvestorDetails} />} */}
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
