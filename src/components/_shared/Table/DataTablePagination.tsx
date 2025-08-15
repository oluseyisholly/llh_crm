import { Button } from '@packages/ui';
import { Table } from '@tanstack/react-table';

interface DataTablePaginationProps<TData> {
    table: Table<TData>;
}

export function DataTablePagination<TData>({ table }: DataTablePaginationProps<TData>) {
    const currentPage = table.getState().pagination.pageIndex + 1;
    const totalPages = table.getPageCount();
    const totalRows = table.getFilteredRowModel().rows.length;
    const pageSize = table.getState().pagination.pageSize;
    const startRow = (currentPage - 1) * pageSize + 1;
    const endRow = Math.min(currentPage * pageSize, totalRows);

    return (
        <nav
            className="flex flex-col items-center justify-between px-2 py-2 space-y-2 sm:flex-row sm:space-y-0"
            role="navigation"
            aria-label="Table pagination"
        >
            <div className="w-full text-sm text-center text-muted-foreground sm:w-auto sm:text-left" aria-live="polite">
                Showing {startRow} to {endRow} of {totalRows} results (Page {currentPage} of {totalPages})
            </div>
            <div
                className="flex justify-center w-full space-x-2 sm:w-auto sm:justify-end"
                role="group"
                aria-label="Pagination controls"
            >
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                    aria-label={`Go to previous page (page ${currentPage - 1})`}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                    aria-label={`Go to next page (page ${currentPage + 1})`}
                >
                    Next
                </Button>
            </div>
        </nav>
    );
}
