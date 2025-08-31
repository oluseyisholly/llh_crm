'use client';
import { useFindBalanceQuery } from '@llh/services/wallet';

export const useGetBalance = () => {

    const { data, isFetching: isLoading } = useFindBalanceQuery({});

    return {
        data: data?.data,
        isLoading
    };
};
