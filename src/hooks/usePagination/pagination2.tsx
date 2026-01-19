'use client';
import { formatDateForPostgres } from '@llh/utils';
import { useState } from 'react';
import { DateRange } from 'react-day-picker';

export const useGetPaginationQuery = (useFindQuery, args = {}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [search, setSearch] = useState('');
    const [cursorStack, setCursorStack] = useState<Array<{ next?: string; prev?: string }>>([{}]);
    const [fromDate, setFromDate] = useState<string>();
    const [toDate, setToDate] = useState<string>();
    const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

    const currentCursor = cursorStack[cursorStack.length - 1] || {};

    const { data, isFetching: isLoading, error, isError } = useFindQuery({
        search,
        limit,
        ...currentCursor,
        ...(fromDate && { fromDate }),
        ...(toDate && { toDate }),
        ...args
    });

    console.log('Pagination Debug:', { 
        data: data?.data, 
        currentPage,
        cursorStack,
        currentCursor,
        hasNextPage: data?.data?.pageInfo?.hasNextPage,
        hasPrevPage: data?.data?.pageInfo?.hasPreviousPage
    })

    const handlePageChange = ({ next, prev }: { next?: string; prev?: string; limit: number; page?: number }) => {
        if (next) {
            // Going forward: push new cursor to stack
            setCurrentPage((p) => p + 1);
            setCursorStack((stack) => [...stack, { next }]);
        } else if (prev) {
            // Going backward: pop from stack
            setCurrentPage((p) => Math.max(1, p - 1));
            setCursorStack((stack) => stack.length > 1 ? stack.slice(0, -1) : stack);
        }
    };

    const handleLimit = (newLimit: number) => {
        setLimit(newLimit);
    };

    const handleSetFrom_ToDatae = (from: Date, to: Date) => {
        setDateRange({ from, to });
        setFromDate(formatDateForPostgres(from));
        setToDate(formatDateForPostgres(to));
    };

    const handleSearch = (newSearch: string) => {
        setSearch(newSearch);
        setCurrentPage(1);
        setCursorStack([{}]);
    };

    // Reset to page 1 if we somehow get out of sync (e.g., no data but page > 1)
    const actualData = data?.data || { edges: [], pageInfo: {} };
    const hasData = (actualData.edges || []).length > 0;
    const effectivePage = !hasData && currentPage > 1 && !isLoading ? 1 : currentPage;

    return {
        data: actualData,
        isLoading,
        isError: false,
        currentPage: effectivePage,
        handlePageChange,
        handleLimit,
        handleSearch,
        limit,
        search,
        fromDate,
        toDate,
        handleSetFrom_ToDatae,
        dateRange
    };
};
