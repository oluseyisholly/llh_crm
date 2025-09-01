'use client';
import { useFindBalanceQuery } from '@llh/services/wallet';
import { useState } from 'react';

export const useGetBalance = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const { data, isFetching: isLoading } = useFindBalanceQuery({});

    return {
        data: data?.data,
        isLoading
    };
};
