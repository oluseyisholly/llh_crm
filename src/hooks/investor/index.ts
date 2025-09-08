'use client';
import { MutationTrigger } from '@reduxjs/toolkit/dist/query/react/buildHooks';
import { usePagination } from '../usePagination';

import { useEffect, useMemo } from 'react';

import { Dict } from '@packages/types';
import { ApiSingleResponse } from '@llh/_shared/namespace';
import { UsePaginationActions, UsePaginationState } from '@llh/types/pagination';
import { useAppSelector } from '@llh/redux/store';
import {
    useCreateInvestorMutation,
    useCreateOrUpdateKYCMutation,
    useDeactivateInvestorMutation,
    useDeleteInvestorMutation,
    useLazyFindAllInvestorsQuery,
    useLazyGetInvestorCountQuery,
    useLazyGetInvestorKYCQuery,
    useLazyGetInvestorQuery,
    useUpdateInvestorMutation
} from '@llh/services/investor';
import { selectFindAllWorkspaceData } from '@llh/redux/selectors/workspace';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';

interface UseInvestorProps {
    key?: string;
    callInvestors?: boolean;
    callInvestorKyc?: boolean;
    callInvestorCount?: boolean;
    search?: string;
    filter?: Dict;
    switchInvestorId?: string;
    id?: string;
}

interface UseInvestorReturnsType {
    createInvestor: MutationTrigger<any>;
    deleteInvestor: MutationTrigger<any>;
    updateInvestor: MutationTrigger<any>;
    triggerInvestors: any;

    findAllInvestorsResponse: ApiSingleResponse<any> | undefined;
    createOrUpdateKYCResponse: Dict;
    updateInvestorResponse: Dict;
    deleteInvestorResponse: Dict;

    pagination: UsePaginationState;
    paginationActions: UsePaginationActions;
    findAllInvestorsLoading: boolean;
    getInvestorLoading: boolean;
    getInvestorData: any;

    getInvestorKycLoading: boolean;
    getInvestorKycData: ApiSingleResponse<InvestorNameSpace.InvestorKYC> | undefined;

    createOrUpdateKYC: MutationTrigger<any>;
    createInvestorResponse: Dict;
    triggerInvestorCount: any;
    getInvestorCountLoading: boolean;
    getInvestorCount: ApiSingleResponse<{ total: number; active: number; inactive: number; default: number; }> | undefined;

    deactivateInvestor: MutationTrigger<any>;
    deactivateInvestorResponse: Dict
}

export const useInvestor = (props: UseInvestorProps): UseInvestorReturnsType => {
    const { callInvestors = false, callInvestorKyc = false, search, filter, id, callInvestorCount = false } = props;

    const { pagination, paginationActions } = usePagination();
    const [createInvestor, createInvestorResponse] = useCreateInvestorMutation();
    const [createOrUpdateKYC, createOrUpdateKYCResponse] = useCreateOrUpdateKYCMutation();
    const [updateInvestor, updateInvestorResponse] = useUpdateInvestorMutation();
    const [deactivateInvestor, deactivateInvestorResponse] = useDeactivateInvestorMutation();
    const [deleteInvestor, deleteInvestorResponse] = useDeleteInvestorMutation();
    const [triggerInvestors, { isLoading: findAllInvestorsLoading }] = useLazyFindAllInvestorsQuery();
    const [getInvestorByIdTrigger, { data: getInvestorData, isLoading: getInvestorLoading }] =
        useLazyGetInvestorQuery();

    const [getInvestorKycByIdTrigger, { data: getInvestorKycData, isLoading: getInvestorKycLoading }] =
        useLazyGetInvestorKYCQuery();

    const [triggerInvestorCount, { data: getInvestorCount, isLoading: getInvestorCountLoading }] = useLazyGetInvestorCountQuery();

    const params = useMemo(
        () => ({
            ...pagination,
            search,
            ...filter
        }),
        [pagination, search, filter]
    );

    const findAllInvestorsResponse = useAppSelector((state) => selectFindAllWorkspaceData(state, params));

    useEffect(() => {
        if (callInvestors) {
            triggerInvestors(params);
        }
    }, [callInvestors, params, triggerInvestors]);

    useEffect(() => {
        if (id) {
            getInvestorByIdTrigger({
                id,
                ...filter
            });
        }
    }, [id, getInvestorByIdTrigger, filter]);

    useEffect(() => {
        if (id && callInvestorKyc) {
            getInvestorKycByIdTrigger({
                filter: { id, ...filter }
            });
        }
    }, [id, callInvestorKyc, getInvestorKycByIdTrigger, filter]);

    useEffect(() => {
        if (callInvestorCount) {
            triggerInvestorCount({})
        }
    }, [callInvestorCount, triggerInvestorCount])

    return {
        createInvestor,
        updateInvestor,
        deleteInvestor,
        triggerInvestors,

        findAllInvestorsResponse,
        createInvestorResponse,
        updateInvestorResponse,
        deleteInvestorResponse,

        pagination,
        paginationActions,
        findAllInvestorsLoading,
        getInvestorLoading,
        getInvestorData,

        getInvestorKycData,
        getInvestorKycLoading,

        createOrUpdateKYC,
        createOrUpdateKYCResponse,
        getInvestorCount,
        getInvestorCountLoading,
        triggerInvestorCount,

        deactivateInvestor,
        deactivateInvestorResponse
    };
};
