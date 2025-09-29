'use client';

import { Dict } from '@packages/types';
import { memo, useMemo, useState } from 'react';
import {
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
import { DataTable, DataTablePagination } from '@llh/components/_shared';
import { blogTableColumns } from './blog-column';
import { useMutation } from 'react-query';
import { deleteBlogPost } from '@llh/queries/blog';
import { toast } from 'sonner';

interface BlogTableProps {
    className?: string;
    data: Dict[];
    isLoading: boolean;
    showcaseOpen?: boolean;
}

export const BlogTable = memo(function BlogTable({ className, data, isLoading }: BlogTableProps) {
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    const mutation = useMutation(deleteBlogPost, {
        onSuccess: () => {
            toast.success("Blog Post deleted successfully");
            window.location.reload();
        },
        onError: (e: Error) => {
            toast.error(e.message);
        }
    })

    const columns = useMemo(() => blogTableColumns(mutation), []);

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
    });

    return (
        <section className={`${className} w-full font-inter`}>
            <div className="w-full border p-6 bg-white  rounded-[8px] shadow-Blog">
                <div className="flex flex-col mt-[20px] gap-4">
                    <section aria-label="Blog data table" className={`${isLoading ? 'flex justify-center' : ''}`}>
                        {isLoading ? (
                            <IconLoader2 className="mr-2  h-10 w-10 animate-spin" />
                        ) : (
                            <DataTable table={table} />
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

export default BlogTable;
