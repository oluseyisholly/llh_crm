'use client';

import { PlotNameSpace } from "@llh/_shared/namespace/plot";
import { useGetAllDistrictsQuery } from "@llh/services";


type ComponentProps = {
    isLoading: Boolean;
    _data: PlotNameSpace.IDistrict[];
};

export const useGetAllDistricts = (phase: string): ComponentProps => {
    const { data, isFetching: isLoading } = useGetAllDistrictsQuery({ phase });

    console.log('useGetAllDistricts - data:', data);

    return {
        _data: data?.data?.edges || [],
        isLoading
    };
};
