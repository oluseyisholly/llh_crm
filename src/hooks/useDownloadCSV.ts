'use client';
import { downloadCSV } from '../utils';

export const useDownloadCSVQuery = (useFindQueryLazy, search, fromDate, toDate, args = {}) => {
    // const { data, isFetching: isLoading } = useFindQueryLazy({
    //     search,
    //     ...args
    // });
    const [fetch, { isLoading, isError }] = useFindQueryLazy();

    async function handledownloadCSV() {
        try {
            const response = await fetch({
                search,
                fromDate,
                toDate,
                ...args
            });

            console.log(response);

            downloadCSV(response?.data);
        } catch (err) {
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
