import { ApiArrayResponse, ApiSingleResponse, plotQueryArgs } from '@llh/_shared/namespace';
import { usePagination } from '@llh/hooks/usePagination';
import { selectFindAllDistrictsData, selectFindAllWorkspaceData } from '@llh/redux/selectors/workspace';
import { useAppSelector } from '@llh/redux/store';
import {
    useCreateDistrictMutation,
    useLazyGetAllDistrictsQuery,
    useLazyGetSingleDistrictQuery,
    useUpdateDistrictMutation
} from '@llh/services/plot';
import { UsePaginationActions, UsePaginationState } from '@llh/types/pagination';
import { Dict } from '@packages/types';
import { MutationTrigger } from '@reduxjs/toolkit/dist/query/react/buildHooks';
import { useEffect, useMemo } from 'react';

// District hooks
interface UseDistrictProps {
    callDistricts?: boolean;
    filter?: plotQueryArgs;
    id?: string;
}

interface UseDistrictReturnsType {
    createDistrict: MutationTrigger<any>;
    updateDistrict: MutationTrigger<any>;
    triggerDistricts: any;
    triggerSingleDistrict: any;

    findAllDistrictsResponse: ApiArrayResponse<any> | undefined;
    singleDistrictResponse: ApiSingleResponse<any> | undefined;
    createDistrictResponse: Dict;
    updateDistrictResponse: Dict;

    pagination: UsePaginationState;
    paginationActions: UsePaginationActions;
    findAllDistrictsLoading: boolean;
    getSingleDistrictLoading: boolean;
}

export const useDistrict = (props: UseDistrictProps): UseDistrictReturnsType => {
    const { callDistricts = false, filter, id } = props;

    const { pagination, paginationActions } = usePagination();
    const [createDistrict, createDistrictResponse] = useCreateDistrictMutation();
    const [updateDistrict, updateDistrictResponse] = useUpdateDistrictMutation();
    const [triggerDistricts, { isLoading: findAllDistrictsLoading }] = useLazyGetAllDistrictsQuery();
    const [triggerSingleDistrict, { data: singleDistrictResponse, isLoading: getSingleDistrictLoading }] =
        useLazyGetSingleDistrictQuery();

    const params = useMemo<plotQueryArgs>(
        () => ({
            ...pagination,
            ...filter
        }),
        [pagination, filter]
    );

    const findAllDistrictsResponse = useAppSelector((state) => selectFindAllDistrictsData(state, params));

    useEffect(() => {
        if (callDistricts) {
            triggerDistricts(params);
        }
    }, [callDistricts, params, triggerDistricts]);

    useEffect(() => {
        if (id) {
            triggerSingleDistrict({
                id,
                ...filter
            });
        }
    }, [filter, triggerSingleDistrict, id]);

    return {
        createDistrict,
        updateDistrict,
        triggerDistricts,
        triggerSingleDistrict,

        findAllDistrictsResponse,
        singleDistrictResponse,
        createDistrictResponse,
        updateDistrictResponse,

        pagination,
        paginationActions,
        findAllDistrictsLoading,
        getSingleDistrictLoading
    };
};
