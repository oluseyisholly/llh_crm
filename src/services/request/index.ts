import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, POST, PUT } from '@llh/_shared/constant';
import { ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { investorTag } from '../tags';
import { downloadResponseHandler } from '@llh/utils';
import { RequestsType, RequestsTypeExtended, RequestTypeExtended } from '@llh/_shared/namespace/request';

const { REQUEST } = ADMIN_URLS;

export const RequestApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllRequest: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: REQUEST.index,
                    params
                } as unknown as FetchArgs),
            providesTags: [investorTag]
        }),

        downloadRequestCSV: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) => {
                return {
                    url: `${REQUEST.download}`,
                    params,
                    responseHandler: downloadResponseHandler
                };
            }
        }),

        createRequest: builder.mutation<ApiSingleResponse<any>, RequestsTypeExtended>({
            query: ({ payload }) => {
                return {
                    url: REQUEST.index,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [investorTag]
        }),

        treatRequest: builder.mutation<ApiSingleResponse<any>, RequestsTypeExtended>({
            query: (id) => {
                return {
                    url: `${REQUEST.treat}/${id}`,
                    method: POST
                };
            },
            invalidatesTags: [investorTag]
        }),

        declineRequest: builder.mutation<ApiSingleResponse<any>, RequestsTypeExtended>({
            query: ({ payload }) => {
                const { id, ..._payload } = payload as any;
                return {
                    url: `${REQUEST.decline}/${payload?.id}`,
                    method: POST,
                    body: _payload
                };
            },
            invalidatesTags: [investorTag]
        })
    })
});

export const {
    useFindAllRequestQuery,
    useLazyDownloadRequestCSVQuery,
    useCreateRequestMutation,
    useTreatRequestMutation,
    useDeclineRequestMutation,
    endpoints: { findAllRequest, downloadRequestCSV, createRequest, treatRequest, declineRequest }
} = RequestApi;
