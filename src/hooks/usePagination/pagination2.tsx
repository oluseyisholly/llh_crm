'use client';
import { useState } from 'react';

export const useGetPaginationQuery = (useFindQuery, args = {}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(15);
    const [search, setSearch] = useState('');
    const [cursor, setCusor] = useState<any>({ next: '', prev: '' });
    const [fromDate, setFromDate] = useState<string>();
    const [toDate, setToDate] = useState<string>();

    const { data, isFetching: isLoading } = useFindQuery({
        search,
        limit,
        next: cursor.next,
        prev: cursor.prev,
        fromDate,
        toDate,
        ...args
    });

    const handlePageChange = ({
        next,
        prev,
        limit
    }: {
        next?: string;
        prev?: string;
        limit: number;
        page?: number;
    }) => {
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

    const handleSetFrom_ToDatae = (from: string, toDate: string) => {
        setFromDate(from);
        setToDate(toDate);
    };

    const handleSearch = (newSearch: string) => {
        setSearch(newSearch);
    };

    return {
        data: data?.data,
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
        handleSetFrom_ToDatae
    };
};
