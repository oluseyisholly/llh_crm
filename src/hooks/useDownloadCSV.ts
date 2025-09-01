'use client';
import { toast } from 'sonner';
import { downloadCSV } from '../utils';
import { QueryActionCreatorResult } from '@reduxjs/toolkit/query';

export const useDownloadCSVQuery = (useFindQueryLazy, search, fromDate, toDate, args = {}) => {
    // const { data, isFetching: isLoading } = useFindQueryLazy({
    //     search,
    //     ...args
    // });
    const [fetch, { isLoading }] = useFindQueryLazy();

    async function handledownloadCSV() {
        try {
            const response = await fetch({
                search,
                fromDate,
                toDate,
                ...args
            });

            if (!response?.isSuccess) {
                throw new Error('No Data');
            }

            downloadCSV(response);
        } catch (err: any) {
            toast.error(err?.message || 'Error downloading CSV');
            console.error('Error downloading CSV:', err);
        }
    }

    return {
        isLoading,
        isError: false,
        handledownloadCSV,
        search
    };
};
