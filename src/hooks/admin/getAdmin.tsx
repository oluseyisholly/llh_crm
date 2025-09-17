'use client';
import { toast } from 'sonner';
import { QueryActionCreatorResult } from '@reduxjs/toolkit/query';
import { useLazyFindOneAdminQuery } from '@llh/services/admin';

export const useGetSingleAdmin = (id: string) => {
    // const { data, isFetching: isLoading } = useFindQueryLazy({
    //     search,
    //     ...args
    // });
    const [fetch, { isLoading }] = useLazyFindOneAdminQuery();

    const handleGetSingleAdmin = async () => {
        const response = await fetch(id).unwrap();

        console.log(response, 'single admin');

        return response?.data;
    };

    return {
        isLoading,
        handleGetSingleAdmin
    };
};
