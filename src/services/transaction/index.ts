import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, DELETE, GET, POST, PUT } from '@llh/_shared/constant';
import { ApiArrayResponse, ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { plotTag } from '../tags';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { Dict } from '@packages/types';

const TRANSACTION_URL = ADMIN_URLS.TRANSACTION;

export const transactionApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllTransactions: builder.query<ApiArrayResponse<TransactionNameSpace.TransactionResponse[]>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: TRANSACTION_URL.index,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        findAllInvestorsByPlotId: builder.query<
            ApiArrayResponse<TransactionNameSpace.TransactionWithInvestorsDetails[]>,
            { plotId: string }
        >({
            query: (params) => ({
                url: `${TRANSACTION_URL.index}/investors/${params.plotId}`,
                params
            }),
            providesTags: [plotTag]
        })
        // getPlotByQuery: builder.query<
        //     ApiResponse<PlotNameSpace.PlotRequest['payload']>,
        //     {
        //         phase: string;
        //         district: string;
        //         landUse: string;
        //         density: string;
        //         sizeSqm: number;
        //         landPreference: string;
        //     }
        // >({
        //     query: (params) => ({
        //         url: `${TRANSACTION_URL.index}/single`,
        //         method: GET,
        //         params: params
        //     }),
        //     providesTags: [plotTag]
        // }),

        // createPlot: builder.mutation<ApiPlotResponse<PlotNameSpace.Plot>, PlotNameSpace.PlotRequest>({
        //     query: ({ payload }) => {
        //         return {
        //             url: TRANSACTION_URL.index,
        //             method: POST,
        //             body: payload
        //         };
        //     },
        //     invalidatesTags: [plotTag]
        // }),
        // updatePlot: builder.mutation<ApiPlotResponse<PlotNameSpace.Plot>, PlotNameSpace.PlotRequest>({
        //     query: ({ payload }) => {
        //         return {
        //             url: `${TRANSACTION_URL.index}/${payload?.id}`,
        //             method: PUT,
        //             body: payload
        //         };
        //     },
        //     invalidatesTags: [plotTag]
        // }),
        // deletePlot: builder.mutation<Dict, PlotNameSpace.PlotRequest>({
        //     query: ({ payload }) => {
        //         return {
        //             url: `${TRANSACTION_URL.index}/${payload?.id}`,
        //             method: DELETE
        //         };
        //     },
        //     invalidatesTags: [plotTag]
        // })
    })
});

export const {
    useFindAllTransactionsQuery,
    useLazyFindAllTransactionsQuery,
    useLazyFindAllInvestorsByPlotIdQuery,
    useFindAllInvestorsByPlotIdQuery,

    endpoints: { findAllTransactions, findAllInvestorsByPlotId }
} = transactionApi;
