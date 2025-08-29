'use client';
import { useFindAllAuditLogsQuery } from '@llh/services/auditLogs';
import { useState } from 'react';

export const useGetPaginationQuery = (useFindQuery, args = {} ) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(15);
    const [search, setSearch] = useState('');
    const [cursor, setCusor] = useState<any>({ next: '', prev: '' });

    const { data, isFetching: isLoading } = useFindQuery({
        search,
        limit,
        next: cursor.next,
        prev: cursor.prev,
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
        search
    };
};
