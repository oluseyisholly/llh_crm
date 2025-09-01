import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS } from '@llh/_shared/constant';
import { ApiArrayResponse, ApiSingleResponse, plotQueryArgs, QueryArgs } from '@llh/_shared/namespace';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { downloadResponseHandler } from '@llh/utils';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { plotTag } from '../tags';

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
        }),
        getSingleSubDistrictTransactions: builder.query<
            ApiArrayResponse<TransactionNameSpace.TransactionResponse[]>,
            plotQueryArgs
        >({
            query: (params: plotQueryArgs) =>
                ({
                    url: `${TRANSACTION_URL.index}`,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        downloadTransactionCSV: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) => {
                return {
                    url: `${TRANSACTION_URL.download}`,
                    params,
                    responseHandler: downloadResponseHandler
                };
            }
        })
    })
});

export const {
    useFindAllTransactionsQuery,
    useLazyFindAllTransactionsQuery,
    useLazyFindAllInvestorsByPlotIdQuery,
    useFindAllInvestorsByPlotIdQuery,
    useLazyGetSingleSubDistrictTransactionsQuery,
    useLazyDownloadTransactionCSVQuery,
    endpoints: {
        findAllTransactions,
        findAllInvestorsByPlotId,
        getSingleSubDistrictTransactions,
        downloadTransactionCSV
    }
} = transactionApi;
