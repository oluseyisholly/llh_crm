import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, PUT, POST } from '@llh/_shared/constant';
import { ApiArrayPagination, ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { investorTag } from '../tags';
import { downloadResponseHandler } from '@llh/utils';
import { AdminRequestExtended, AdminResponse } from '@llh/_shared/namespace/admin';
// import { POST } from '@llh/app/api/admin';

const { ADMIN } = ADMIN_URLS;

export const adminApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllAdmin: builder.query<ApiArrayPagination<AdminResponse>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: ADMIN.index,
                    params
                } as unknown as FetchArgs),
            providesTags: [investorTag]
        }),
        downloadAdminCSV: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) => {
                return {
                    url: `${ADMIN.download}`,
                    params,
                    responseHandler: downloadResponseHandler
                };
            }
        }),
        createAdmin: builder.mutation<ApiSingleResponse<any>, AdminRequestExtended>({
            query: ({ payload }) => {
                return {
                    url: ADMIN.index,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [investorTag]
        }),
        updateAdmin: builder.mutation<ApiSingleResponse<any>, AdminRequestExtended>({
            query: ({ payload }) => {
                const { id, ..._payload } = payload as any;
                return {
                    url: `${ADMIN.index}/${payload?.id}`,
                    method: PUT,
                    body: _payload
                };
            },
            invalidatesTags: [investorTag]
        })
    })
});

export const {
    useFindAllAdminQuery,
    useLazyDownloadAdminCSVQuery,
    useCreateAdminMutation,
    useUpdateAdminMutation,
    endpoints: { findAllAdmin, downloadAdminCSV, createAdmin, updateAdmin }
} = adminApi;
