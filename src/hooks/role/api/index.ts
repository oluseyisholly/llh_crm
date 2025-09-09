'use client';

import { useFindAllPermissionQuery } from '@llh/services/roles';

export const useGetAllPermissions = () => {
    const { data, isFetching: isLoading } = useFindAllPermissionQuery({});

    console.log(data);

    return {
        data: data?.data?.features,
        isLoading
    };
};
