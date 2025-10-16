'use client';
import { useGetAllPhasesQuery } from '@llh/services';
import { Phase } from '@llh/types/types';

type ComponentProps = {
    isLoading: Boolean;
    _data: Phase[];
};

export const useGetAllPhases = (): ComponentProps => {
    const { data, isFetching: isLoading } = useGetAllPhasesQuery({});

    return {
        _data: data?.data?.edges || [],
        isLoading
    };
};
