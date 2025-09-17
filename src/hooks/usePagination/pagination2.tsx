'use client';
import { formatDateForPostgres } from '@llh/utils';
import { useState } from 'react';
import { DateRange } from 'react-day-picker';

export const useGetPaginationQuery = (useFindQuery, args = {}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(15);
    const [search, setSearch] = useState('');
    const [cursor, setCusor] = useState<any>({ next: '', prev: '' });
    const [fromDate, setFromDate] = useState<string>();
    const [toDate, setToDate] = useState<string>();
    const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

    const { data, isFetching: isLoading, error, isError } = useFindQuery({
        search,
        limit,
        next: cursor.next,
        prev: cursor.prev,
        // fromDate,
        // toDate,
        ...args
    });

    console.log(data)

    const handlePageChange = ({ next, prev }: { next?: string; prev?: string; limit: number; page?: number }) => {
        if (next) {
            setCurrentPage((prev) => prev + 1);
            setCusor({ next, prev: '' });
        }
        if (prev) {
            setCurrentPage((prev) => (prev > 1 ? prev - 1 : 1));
            setCusor({ next: '', prev });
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
    };

    return {
        data: data?.data || { edges: [] },
        isLoading,
        isError: false,
        currentPage,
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
