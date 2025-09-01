import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS } from '@llh/_shared/constant';
import { ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';

const WALLET_URL = ADMIN_URLS.WALLET;

export const walletApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findBalance: builder.query<ApiSingleResponse<TransactionNameSpace.BalanceType>, QueryArgs>({
            query: () =>
                ({
                    url: WALLET_URL.index
                } as unknown as FetchArgs)
        })
    })
});

export const {
    useFindBalanceQuery,
    endpoints: { findBalance }
} = walletApi;
