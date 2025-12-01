'use client';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { clearSubDistrictForm } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import BackButton from '../../backbutton';
import FilterDropdown from '../FilterDropdown';
import SubDistrictCard from '../cards/subDistrictCard';
import { Filters, SubDistrictViewProps } from '../types/property';
import { useGetSingleDistrictQuery } from '@llh/services';

export default function SubDistrictView({ districtId, properties, isLoading, slug }: SubDistrictViewProps) {
    const [subdistrict, setSubDistrict] = useState<PlotNameSpace.ISubDistrict[]>([]);
    const [districtValue, setDistrictValue] = useState({
        // phase: [] as string[],
        landUse: [] as string[],
        density: [] as string[],
        landPreference: [] as string[]
    });
    const dispatch = useAppDispatch();
    const permissionData = useAppSelector((state) => state.permission);
    const canCreatePlot = findAction(ModuleKeys.plot, actionKeys.canCreate, permissionData);
    const canUpdatePlot = findAction(ModuleKeys.plot, actionKeys.canUpdate, permissionData);

    const { data: districtData, isLoading: loadingDistrictData } = useGetSingleDistrictQuery({
        id: districtId
    });

    console.log(districtId);

    useEffect(() => {
        if (!loadingDistrictData && districtData?.data) {
            // console.log({ data });
            setDistrictValue({
                // name: districtData.data.name || '',
                // phase: [districtData.data.phase],
                landUse: districtData.data.landUse || [],
                density: districtData.data.density || [],
                landPreference: districtData.data.landPreference || []
            });
        }
    }, [loadingDistrictData]);

    useEffect(() => {
        if (isLoading) {
            setSubDistrict([]);
        } else if (properties) {
            setSubDistrict(properties as PlotNameSpace.ISubDistrict[]);
        }
    }, [isLoading, properties]); // Added data to dependencies

    const [filters, setFilters] = useState<Filters>({
        phase: '',
        district: '',
        landUse: '',
        density: '',
        preference: ''
    });
    const [currentPage, setCurrentPage] = useState(1);

    const getFilteredProperties = () => {
        let filtered = subdistrict?.filter((p) => p.district === slug) as PlotNameSpace.ISubDistrict[];

        // Only apply filter if value is not empty and not 'All'
        if (filters.landUse && filters.landUse !== 'All') {
            filtered = filtered.filter((p) => p.landUse === filters.landUse);
        }
        if (filters.density && filters.density !== 'All') {
            filtered = filtered.filter((p) => p.density === filters.density);
        }
        if (filters.preference && filters.preference !== 'All') {
            filtered = filtered.filter((p) => p.landPreference === filters.preference);
        }

        return filtered;
    };

    const itemsPerPage = 6;
    const onFilterChange = (key: keyof Filters, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setCurrentPage(1); // Reset to first page when filters change
    };

    const filteredProperties = getFilteredProperties();

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProperties = filteredProperties.slice(startIndex, startIndex + itemsPerPage);

    const router = useRouter();
    const toForm = (buttonType: string) => {
        if (buttonType === 'district') {
            router.push(`/plots/edit-district/step-1?id=${districtId}`);
        } else {
            dispatch(clearSubDistrictForm());
            router.push('/plots/add-plot/step-1');
        }
    };

    return (
        <div className="space-y-6 px-[5px]  lg:px-[70px]">
            {/* Back Button and Title */}
            <div className="flex items-center space-x-4 justify-between">
                <BackButton isArrow={true} title={slug} isBadge={false} />
                <div className="flex justify-end gap-x-3 w-[50%]">
                    {canUpdatePlot && (
                        <button
                            onClick={() => toForm('district')}
                            className="border-[#008080] cursor-pointer rounded border w-full  max-w-[170px] py-3 text-xl hover:border-[#006666] hover:border-2"
                        >
                            Edit District
                        </button>
                    )}
                    {canCreatePlot && (
                        <button
                            onClick={() => toForm('plot')}
                            className="bg-[#008080] cursor-pointer w-full rounded max-w-[170px] text-white px-10 py-3 text-xl hover:bg-[#006666]"
                        >
                            Add Plots
                        </button>
                    )}
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-7 items-center">
                <div className="w-full">
                    <label>Property Type</label>
                    <FilterDropdown
                        value={filters.landUse}
                        options={districtValue.landUse}
                        placeholder="All"
                        onChange={(value) => onFilterChange('landUse', value)}
                    />
                </div>
                <div className="w-full">
                    <label>Density</label>
                    <FilterDropdown
                        value={filters.density}
                        options={districtValue.density}
                        placeholder="All"
                        onChange={(value) => onFilterChange('density', value)}
                    />
                </div>
                <div className="w-full">
                    <label>Amenities</label>
                    <FilterDropdown
                        value={filters.preference}
                        options={districtValue.landPreference}
                        placeholder="All"
                        onChange={(value) => onFilterChange('preference', value)}
                    />
                </div>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {isLoading ? (
                    Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
                    ))
                ) : filteredProperties.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-20">
                        <p className="text-gray-500 text-lg mb-6">No subdistricts available here yet.</p>
                        <button
                            onClick={() => toForm('plot')}
                            className="bg-[#008080] hover:bg-[#006666] text-white px-10 py-3 rounded-lg shadow-md transition"
                        >
                            + Add Plot
                        </button>
                    </div>
                ) : (
                    paginatedProperties.map((property) => (
                        <SubDistrictCard key={property.id} slug={slug} property={property} />
                    ))
                )}
            </div>
        </div>
    );
}
