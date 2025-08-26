import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, DELETE, GET, PATCH, POST, PUT } from '@llh/_shared/constant';
import { ApiArrayResponse, ApiSingleResponse, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { plotTag } from '../tags';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Dict } from '@packages/types';

const PLOT_URL = ADMIN_URLS.PLOT;

export const plotApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getTotals: builder.query<ApiSingleResponse<Dict>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: `${PLOT_URL.index}/all`,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        getAllDistricts: builder.query<ApiArrayResponse<PlotNameSpace.District[]>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: `${PLOT_URL.district}/all`,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        getSingleDistrict: builder.query<Dict, PlotNameSpace.PlotRequest>({
            query: ({ payload }) => {
                return {
                    url: `${PLOT_URL.district}/${payload?.id}`,
                    method: GET
                };
            },
            providesTags: [plotTag]
        }),
        findAllPlots: builder.query<ApiArrayResponse<PlotNameSpace.Plot[]>, QueryArgs>({
            query: (params: QueryArgs) =>
                ({
                    url: `${PLOT_URL.index}/all`,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        getPlot: builder.query<ApiArrayResponse<PlotNameSpace.Plot>, { id: string; population?: string }>({
            query: ({ id, population }) => ({
                url: `${PLOT_URL.index}/${id}`,
                params: population ? { population } : {}
            }),
            providesTags: [plotTag]
        }),
        getPlotByQuery: builder.query<
            ApiSingleResponse<PlotNameSpace.PlotRequest['payload']>,
            {
                phase: string;
                district: string;
                landUse: string;
                density: string;
                sizeSqm: number;
                landPreference: string;
            }
        >({
            query: (params) => ({
                url: `${PLOT_URL.index}/single`,
                method: GET,
                params: params
            }),
            providesTags: [plotTag]
        }),

        createPlot: builder.mutation<ApiSingleResponse<PlotNameSpace.Plot>, PlotNameSpace.Plot>({
            query: (payload) => {
                return {
                    url: PLOT_URL.index,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),
        updatePlot: builder.mutation<ApiSingleResponse<PlotNameSpace.Plot>, PlotNameSpace.Plot>({
            query: (payload) => {
                return {
                    url: `${PLOT_URL.index}`,
                    method: PATCH,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),
        deletePlot: builder.mutation<Dict, PlotNameSpace.PlotRequest>({
            query: ({ payload }) => {
                return {
                    url: `${PLOT_URL.index}/${payload?.id}`,
                    method: DELETE
                };
            },
            invalidatesTags: [plotTag]
        })
    })
});

export const {
    useCreatePlotMutation,
    useFindAllPlotsQuery,
    useLazyFindAllPlotsQuery,
    useLazyGetPlotQuery,
    useLazyGetPlotByQueryQuery,
    useGetPlotByQueryQuery,
    useUpdatePlotMutation,
    useDeletePlotMutation,
    endpoints: { createPlot, findAllPlots, getPlot, getPlotByQuery, updatePlot, deletePlot }
} = plotApi;
