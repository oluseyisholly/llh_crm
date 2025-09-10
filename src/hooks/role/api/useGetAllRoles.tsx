'use client';

import { useFindAllRoleQuery } from '@llh/services/roles';

export const useGetAllRoles = () => {
    const { data, isFetching: isLoading } = useFindAllRoleQuery({ limit: 100 });

    console.log(data);

    return {
        data: data?.data || [],
        isLoading
    };
};
