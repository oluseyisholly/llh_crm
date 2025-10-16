'use client';

import { PlotNameSpace } from "@llh/_shared/namespace/plot";
import { useGetAllDistrictsQuery } from "@llh/services";


type ComponentProps = {
    isLoading: boolean;
    _data: PlotNameSpace.IDistrict[];
};

export const useGetAllDistricts = (phase: string): ComponentProps => {
    const { data, isFetching: isLoading } = useGetAllDistrictsQuery({ phase });


    return {
        _data: data?.data?.edges || [],
        isLoading
    };
};
