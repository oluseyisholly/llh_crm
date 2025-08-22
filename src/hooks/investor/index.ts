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
    useDeleteInvestorMutation,
    useLazyFindAllInvestorsQuery,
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
    createInvestorResponse: Dict;
    updateInvestorResponse: Dict;
    deleteInvestorResponse: Dict;

    pagination: UsePaginationState;
    paginationActions: UsePaginationActions;
    findAllInvestorsLoading: boolean;
    getInvestorLoading: boolean;
    getInvestorData: any;

    getInvestorKycLoading: boolean;
    getInvestorKycData: ApiResponse<InvestorNameSpace.InvestorKYC> | undefined;
}

export const useInvestor = (props: UseInvestorProps): UseInvestorReturnsType => {
    const { callInvestors = false, callInvestorKyc = false, search, filter, id } = props;

    const { pagination, paginationActions } = usePagination();
    const [createInvestor, createInvestorResponse] = useCreateInvestorMutation();
    const [updateInvestor, updateInvestorResponse] = useUpdateInvestorMutation();
    const [deleteInvestor, deleteInvestorResponse] = useDeleteInvestorMutation();
    const [triggerInvestors, { isLoading: findAllInvestorsLoading }] = useLazyFindAllInvestorsQuery();
    const [getInvestorByIdTrigger, { data: getInvestorData, isLoading: getInvestorLoading }] =
        useLazyGetInvestorQuery();

    const [getInvestorKycByIdTrigger, { data: getInvestorKycData, isLoading: getInvestorKycLoading }] =
        useLazyGetInvestorKYCQuery();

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
    }, [id]);

    useEffect(() => {
        if (id && callInvestorKyc) {
            getInvestorKycByIdTrigger({
                filter: { id: 'cb249cc3-f7a0-4ffc-b630-c18a1a99f5e3', ...filter }
            });
        }
    }, [id, callInvestorKyc]);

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
        getInvestorKycLoading
    };
};
