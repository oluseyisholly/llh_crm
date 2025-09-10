import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, POST, PUT } from '@llh/_shared/constant';
import { ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { investorTag } from '../tags';
import { downloadResponseHandler } from '@llh/utils';
import { RoleRequest, RoleRequestExtended } from '@llh/_shared/namespace/role';

const { ROLE } = ADMIN_URLS;

export const roleApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllRole: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: ROLE.index,
                    params
                } as unknown as FetchArgs),
            providesTags: [investorTag]
        }),

        downloadRoleCSV: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) => {
                return {
                    url: `${ROLE.download}`,
                    params,
                    responseHandler: downloadResponseHandler
                };
            }
        }),

        findAllPermission: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: ROLE.permissions,
                    params
                } as unknown as FetchArgs)
        }),
        createRole: builder.mutation<ApiSingleResponse<any>, RoleRequestExtended>({
            query: ({ payload }) => {

                console.log(payload);
                return {
                    url: ROLE.index,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [investorTag]
        }),
        updateRole: builder.mutation<ApiSingleResponse<any>, RoleRequestExtended>({
            query: ({ payload }) => {

                const {id, ..._payload} = payload as any
                return {
                    url: `${ROLE.index}/${payload?.id}`,
                    method: PUT,
                    body: _payload
                };
            },
            invalidatesTags: [investorTag]
        })
    })
});

export const {
    useFindAllRoleQuery,
    useLazyDownloadRoleCSVQuery,
    useFindAllPermissionQuery,
    useCreateRoleMutation,
    useUpdateRoleMutation,
    endpoints: { findAllRole, downloadRoleCSV, findAllPermission, createRole, updateRole }
} = roleApi;
