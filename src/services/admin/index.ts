import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, PUT, POST, DELETE, GET } from '@llh/_shared/constant';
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

        findOneAdmin: builder.query<ApiSingleResponse<any>, string>({
            query: (id) => {
                return {
                    url: `${ADMIN.index}/${id}`,
                    method: GET
                };
            }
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
        }),

        deleteAdmin: builder.mutation<ApiSingleResponse<any>, string>({
            query: (id) => {
                return {
                    url: `${ADMIN.index}/${id}`,
                    method: DELETE
                };
            },
            invalidatesTags: [investorTag]
        }),

        deActivateAdmin: builder.mutation<ApiSingleResponse<any>, string>({
            query: (id) => {
                return {
                    url: `${ADMIN.deactivate}/${id}`,
                    method: POST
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
    useDeleteAdminMutation,
    useDeActivateAdminMutation,
    useLazyFindOneAdminQuery,
    endpoints: { findAllAdmin, downloadAdminCSV, createAdmin, updateAdmin, deleteAdmin, deActivateAdmin, findOneAdmin }
} = adminApi;
