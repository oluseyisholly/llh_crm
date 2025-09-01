/* eslint-disable @typescript-eslint/no-empty-object-type */
import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, GET, POST, PUT } from '@llh/_shared/constant';
import { ApiArrayResponse, ApiSingleResponse, plotQueryArgs } from '@llh/_shared/namespace';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { plotTag } from '../tags';

const PLOT_URL = ADMIN_URLS.PLOT;

export const plotApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getTotals: builder.query<ApiSingleResponse<PlotNameSpace.ITotals>, {}>({
            query: (params: {}) =>
                ({
                    url: `${PLOT_URL.district}/total`,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        getAllDistricts: builder.query<ApiArrayResponse<PlotNameSpace.IDistrict[]>, plotQueryArgs>({
            query: (params: plotQueryArgs) => {
                // console.log('districtttttttttttttttt: ', params);
                return {
                    url: `${PLOT_URL.district}/all`,
                    params
                } as unknown as FetchArgs;
            },
            providesTags: [plotTag]
        }),
        getSingleDistrict: builder.query<ApiSingleResponse<PlotNameSpace.IDistrict>, plotQueryArgs>({
            query: (params: plotQueryArgs) => {
                return {
                    url: `${PLOT_URL.district}/${params?.id}`,
                    method: GET
                };
            },
            providesTags: [plotTag]
        }),

        createDistrict: builder.mutation<ApiSingleResponse<PlotNameSpace.IDistrict>, PlotNameSpace.IDistrict>({
            query: (payload) => {
                return {
                    url: PLOT_URL.district,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),
        updateDistrict: builder.mutation<ApiSingleResponse<PlotNameSpace.IDistrict>, PlotNameSpace.IDistrict>({
            query: (payload) => {
                return {
                    url: `${PLOT_URL.district}`,
                    method: PUT,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),

        //SUBDISTRICT
        getAllSubDistricts: builder.query<ApiArrayResponse<PlotNameSpace.ISubDistrict[]>, plotQueryArgs>({
            query: (params: plotQueryArgs) => {
                // console.log('paramssssssss: ', params);
                return {
                    url: `${PLOT_URL.sub_district}/all`,
                    params
                } as unknown as FetchArgs;
            },
            providesTags: [plotTag]
        }),
        getSingleSubdistrict: builder.query<ApiSingleResponse<PlotNameSpace.ISubDistrict>, plotQueryArgs>({
            query: (params: plotQueryArgs) => {
                // console.log({ params });
                return {
                    url: `${PLOT_URL.sub_district}/single/${params?.id}`,
                    method: GET
                };
            },
            providesTags: [plotTag]
        }),

        createSubDistrict: builder.mutation<ApiSingleResponse<PlotNameSpace.ISubDistrict>, PlotNameSpace.ISubDistrict>({
            query: (payload) => {
                return {
                    url: PLOT_URL.sub_district,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),
        updateSubDistrict: builder.mutation<ApiSingleResponse<PlotNameSpace.ISubDistrict>, PlotNameSpace.ISubDistrict>({
            query: (payload) => {
                return {
                    url: `${PLOT_URL.sub_district}`,
                    method: PUT,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),

        //PLOTS
        getAllPlots: builder.query<ApiArrayResponse<PlotNameSpace.IAllPurchasedPlot[]>, plotQueryArgs>({
            query: (params: plotQueryArgs) => {
                // console.log('parrrraammmmmmmmm');
                return {
                    url: `${PLOT_URL.index}/all`,
                    params
                } as unknown as FetchArgs;
            },
            providesTags: [plotTag]
        }),
        getSinglePlot: builder.query<ApiSingleResponse<PlotNameSpace.IPurchasedPlot>, plotQueryArgs>({
            query: (params: plotQueryArgs) => ({
                url: `${PLOT_URL.index}/single/${params.id}`,
                params
            }),
            providesTags: [plotTag]
        }),

        //OFFER
        getAllInvestorsOffers: builder.query<ApiArrayResponse<OfferNameSpace.IOffer[]>, plotQueryArgs>({
            query: (params: plotQueryArgs) =>
                ({
                    url: `${PLOT_URL.offer}/investors/all`,
                    params
                } as unknown as FetchArgs),
            providesTags: [plotTag]
        }),
        getSingleInvestorOffers: builder.query<ApiSingleResponse<OfferNameSpace.IOffer>, plotQueryArgs>({
            query: (params: plotQueryArgs) => ({
                url: `${PLOT_URL.offer}/investor/all/${params.investorId}`,
                params
            }),
            providesTags: [plotTag]
        }),
        investorCreateRequest: builder.mutation<ApiSingleResponse<OfferNameSpace.IOffer>, OfferNameSpace.IOffer>({
            query: (payload) => {
                return {
                    url: `${PLOT_URL.offer}/request`,
                    method: POST,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),
        investorAcceptsOffer: builder.mutation<ApiSingleResponse<OfferNameSpace.IOffer>, OfferNameSpace.IOffer>({
            query: (payload) => {
                return {
                    url: `${PLOT_URL.offer}/accept`,
                    method: PUT,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        }),
        sendOrApproveOffer: builder.mutation<ApiSingleResponse<OfferNameSpace.IOffer>, OfferNameSpace.IOffer>({
            query: (payload) => {
                return {
                    url: `${PLOT_URL.offer}/send-or-approve`,
                    method: PUT,
                    body: payload
                };
            },
            invalidatesTags: [plotTag]
        })
    })
});

export const {
    useCreateDistrictMutation,
    useCreateSubDistrictMutation,
    useGetAllDistrictsQuery,
    useLazyGetAllDistrictsQuery,
    useGetAllSubDistrictsQuery,
    useGetAllInvestorsOffersQuery,
    useLazyGetAllInvestorsOffersQuery,
    useLazyGetAllSubDistrictsQuery,
    useLazyGetAllPlotsQuery,
    useGetAllPlotsQuery,
    useGetSinglePlotQuery,
    useGetSingleDistrictQuery,
    useLazyGetSingleDistrictQuery,
    useLazyGetSingleSubdistrictQuery,
    useGetSingleSubdistrictQuery,
    useGetSingleInvestorOffersQuery,
    useUpdateDistrictMutation,
    useUpdateSubDistrictMutation,
    useGetTotalsQuery,
    useSendOrApproveOfferMutation,
    endpoints: {
        createDistrict,
        createSubDistrict,
        updateDistrict,
        updateSubDistrict,
        getAllDistricts,
        getAllSubDistricts,
        getAllPlots,
        getAllInvestorsOffers,
        getSingleDistrict,
        getSingleSubdistrict,
        getSingleInvestorOffers,
        getSinglePlot,
        investorCreateRequest,
        investorAcceptsOffer,
        sendOrApproveOffer,
        getTotals
    }
} = plotApi;
