'use client';

import React from 'react';
import { District, Filters } from '../types/property';
import DistrictCard from '../cards/DistrictCard';
import { useRouter } from 'next/navigation';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { useGetAllDistrictsQuery } from '@llh/services/plot';
import { IconLoader2 } from '@tabler/icons-react';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useSelector } from 'react-redux';
import { setIDs } from '@llh/redux/slices/plot';

interface InventoryViewProps {
    filters: Filters;
    onFilterChange: (key: keyof Filters, value: string, tab: string) => void;
}

export default function InventoryView({ filters, onFilterChange }: InventoryViewProps) {
    const dispatch = useAppDispatch();
    const {
        data: districtData,
        isLoading: isLoadingDistricts,
        isError: isErrorDistricts,
        isFetching: isFetchDistricts
    } = useGetAllDistrictsQuery({
        phase: filters.phase || 'Phase 1'
    });

    const router = useRouter();

    const onDistrictClick = (district: PlotNameSpace.IDistrict) => {
        dispatch(setIDs({ districtId: district.id }));
        router.push(`/plots/${district.name.split(' ').join('-')}`);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Districts</h2>
                <select
                    value={filters.phase}
                    onChange={(e) => onFilterChange('phase', e.target.value, 'Inventory')}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="">Phase 1</option>
                    <option value="Phase 1">Phase 1</option>
                    <option value="Phase 2">Phase 2</option>
                    <option value="Phase 3">Phase 3</option>
                </select>
            </div>

            <div className="">
                <div className="text-4xl font-bold w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoadingDistricts || isFetchDistricts ? (
                        <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                    ) : isErrorDistricts ? (
                        <div>Error loading districts</div>
                    ) : (
                        districtData?.data?.edges?.map((district) => (
                            <DistrictCard
                                key={district.id}
                                district={district}
                                onClick={() => onDistrictClick(district)}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
