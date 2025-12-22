import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, DELETE, PATCH, POST, PUT } from '@llh/_shared/constant';
import { ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { investorKYCTag, investorTag } from '../tags';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { Dict } from '@packages/types';
import { downloadResponseHandler } from '@llh/utils';

const { INVESTOR: INVESTOR_URL, KYC: KYC_URL } = ADMIN_URLS;

export const investorApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllInvestors: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: INVESTOR_URL.index,
                    params
                } as unknown as FetchArgs),
            providesTags: [investorTag]
        }),
        getInvestor: builder.query<ApiSingleResponse<InvestorNameSpace.Investor>, { id: string; population?: string }>({
            query: ({ id, population }) => ({
                url: `${INVESTOR_URL.index}/${id}`,
                params: population ? { population } : {}
            }),
            providesTags: [investorTag]
        }),
        getInvestorCount: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: `${INVESTOR_URL.index}/counts`,
                    params
                } as unknown as FetchArgs),
            providesTags: [investorTag]
        }),
        getInvestorKYC: builder.query<ApiSingleResponse<InvestorNameSpace.InvestorKYC>, QueryArgs>({
            query: ({ filter }) => ({
                url: `${KYC_URL.index}`,
                params: { ...filter }
            }),
            providesTags: [investorKYCTag]
        }),
        createOrUpdateKYC: builder.mutation<
            ApiSingleResponse<InvestorNameSpace.InvestorKYC>,
            InvestorNameSpace.InvestorKycRequest
        >({
            query: ({ payload }) => {
                return {
                    url: KYC_URL.index,
                    method: POST,
                    body: payload,
                    params: { id: payload?.id }
                };
            },
            invalidatesTags: [investorTag]
        }),
        createInvestor: builder.mutation<
            ApiSingleResponse<InvestorNameSpace.Investor>,
            InvestorNameSpace.InvestorRequest
        >({
            query: ({ payload }) => {
                return {
                    url: INVESTOR_URL.index,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [investorTag]
        }),
        updateInvestor: builder.mutation<
            ApiSingleResponse<InvestorNameSpace.Investor>,
            InvestorNameSpace.InvestorRequest
        >({
            query: ({ payload }) => {
                return {
                    url: `${INVESTOR_URL.index}/${payload?.id}`,
                    method: PUT,
                    body: payload
                };
            },
            invalidatesTags: [investorTag]
        }),
        deactivateInvestor: builder.mutation<
            ApiSingleResponse<InvestorNameSpace.Investor>,
            InvestorNameSpace.InvestorRequest
        >({
            query: ({ payload }) => {
                return {
                    url: `${INVESTOR_URL.index}/change-status?id=${payload?.id}`,
                    method: PATCH,
                    body: payload
                };
            },
            invalidatesTags: [investorTag]
        }),
        deleteInvestor: builder.mutation<Dict, InvestorNameSpace.InvestorRequest>({
            query: (id) => {
                console.log({ id }, 'IN MUTATION');
                return {
                    url: `${INVESTOR_URL.index}/${id}`,
                    method: DELETE
                };
            },
            invalidatesTags: [investorTag]
        }),

        downloadInvestorCSV: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) => {
                return {
                    url: `${INVESTOR_URL.download}`,
                    params,
                    responseHandler: downloadResponseHandler
                };
            }
        })
    })
});

export const {
    useCreateInvestorMutation,
    useFindAllInvestorsQuery,
    useLazyFindAllInvestorsQuery,
    useLazyGetInvestorQuery,
    useLazyGetInvestorKYCQuery,
    useUpdateInvestorMutation,
    useDeleteInvestorMutation,
    useLazyGetInvestorCountQuery,
    useCreateOrUpdateKYCMutation,
    useDeactivateInvestorMutation,
    useLazyDownloadInvestorCSVQuery,

    endpoints: {
        createInvestor,
        findAllInvestors,
        getInvestor,
        updateInvestor,
        deleteInvestor,
        getInvestorKYC,
        getInvestorCount,
        createOrUpdateKYC,
        deactivateInvestor,
        downloadInvestorCSV
    }
} = investorApi;
