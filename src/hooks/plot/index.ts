// 'use client';
// import { MutationTrigger } from '@reduxjs/toolkit/dist/query/react/buildHooks';
// import { usePagination } from '../usePagination';

// import { useEffect, useMemo } from 'react';

// import { Dict } from '@packages/types';
// import { ApiSingleResponse } from '@llh/_shared/namespace';
// import { UsePaginationActions, UsePaginationState } from '@llh/types/pagination';
// import { useAppSelector } from '@llh/redux/store';
// import {
//     useCreatePlotMutation,
//     useDeletePlotMutation,
//     useLazyFindAllPlotsQuery,
//     useLazyGetPlotQuery,
//     useUpdatePlotMutation
// } from '@llh/services/plot';
// import { selectFindAllWorkspaceData } from '@llh/redux/selectors/workspace';

// interface UsePlotProps {
//     key?: string;
//     callPlots?: boolean;
//     search?: string;
//     filter?: Dict;
//     switchPlotId?: string;
//     id?: string;
// }

// interface UsePlotReturnsType {
//     createPlot: MutationTrigger<any>;
//     deletePlot: MutationTrigger<any>;
//     updatePlot: MutationTrigger<any>;
//     triggerPlots: any;

//     findAllPlotsResponse: ApiSingleResponse<any> | undefined;
//     createPlotResponse: Dict;
//     updatePlotResponse: Dict;
//     deletePlotResponse: Dict;

//     pagination: UsePaginationState;
//     paginationActions: UsePaginationActions;
//     findAllPlotsLoading: boolean;
//     getPlotLoading: boolean;
//     getPlotData: any;
// }

// export const usePlot = (props: UsePlotProps): UsePlotReturnsType => {
//     const { callPlots = false, search, filter, id } = props;

//     const { pagination, paginationActions } = usePagination();
//     const [createPlot, createPlotResponse] = useCreatePlotMutation();
//     const [updatePlot, updatePlotResponse] = useUpdatePlotMutation();
//     const [deletePlot, deletePlotResponse] = useDeletePlotMutation();
//     const [triggerPlots, { isLoading: findAllPlotsLoading }] = useLazyFindAllPlotsQuery();
//     const [getPlotByIdTrigger, { data: getPlotData, isLoading: getPlotLoading }] = useLazyGetPlotQuery();

//     const params = useMemo(
//         () => ({
//             ...pagination,
//             search,
//             ...filter
//         }),
//         [pagination, search, filter]
//     );

//     const findAllPlotsResponse = useAppSelector((state) => selectFindAllWorkspaceData(state, params));

//     useEffect(() => {
//         if (callPlots) {
//             triggerPlots(params);
//         }
//     }, [callPlots, params, triggerPlots]);

//     useEffect(() => {
//         if (id) {
//             getPlotByIdTrigger({
//                 id,
//                 ...filter
//             });
//         }
//     }, [filter, getPlotByIdTrigger, id]);

//     return {
//         createPlot,
//         updatePlot,
//         deletePlot,
//         triggerPlots,

//         findAllPlotsResponse,
//         createPlotResponse,
//         updatePlotResponse,
//         deletePlotResponse,

//         pagination,
//         paginationActions,
//         findAllPlotsLoading,
//         getPlotLoading,
//         getPlotData
//     };
// };
