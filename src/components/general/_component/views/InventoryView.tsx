'use client';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { setIDs } from '@llh/redux/slices/plot';
import { useAppDispatch } from '@llh/redux/store';
import { useGetAllDistrictsQuery } from '@llh/services/plot';
import { useRouter } from 'next/navigation';
import DistrictCard from '../cards/DistrictCard';
import FilterDropdown from '../FilterDropdown';
import { Filters } from '../types/property';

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
                <div className="w-[200px]">
                    <FilterDropdown
                        value={filters.phase}
                        options={['Phase 1', 'Phase 2', 'Phase 3']}
                        placeholder="Phase 1"
                        onChange={(value) => onFilterChange('phase', value, 'Inventory')}
                    />
                </div>
            </div>

            <div className="">
                <div className="text-4xl font-bold w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoadingDistricts || isFetchDistricts ? (
                        // <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                        // Show multiple loading skeletons instead of just one spinner
                        Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
                        ))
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
