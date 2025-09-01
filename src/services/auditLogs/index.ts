import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS } from '@llh/_shared/constant';
import { ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { investorTag } from '../tags';
import { downloadResponseHandler } from '@llh/utils';

const { AUDITLOGS } = ADMIN_URLS;

export const auditLogsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllAuditLogs: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: AUDITLOGS.index,
                    params
                } as unknown as FetchArgs),
            providesTags: [investorTag]
        }),
        downloadCSV: builder.query<ApiSingleResponse<any>, QueryArgs>({
            query: (params: QueryArgs) => {
                return {
                    url: `${AUDITLOGS.download}`,
                    params,
                    responseHandler: downloadResponseHandler
                };
            }
        })
    })
});

export const {
    useFindAllAuditLogsQuery,
    useLazyDownloadCSVQuery,
    endpoints: { findAllAuditLogs, downloadCSV }
} = auditLogsApi;
