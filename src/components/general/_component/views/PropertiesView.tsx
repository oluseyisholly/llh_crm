'use client';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { useGetAllPlotsQuery } from '@llh/services';
import { useEffect, useState } from 'react';
import PropertyCard from '../cards/PropertyCard';
import FilterDropdown from '../FilterDropdown';
import Pagination from '../Pagination';
import { Filters, Property } from '../types/property';
import { useGetAllPhases } from '@llh/hooks/phases';
import { useGetAllDistricts } from '@llh/hooks/district';
import { Phase } from '@llh/types/types';

interface PropertiesViewProps {
    properties: Property[];
    filters: Filters;
    currentPage: number;
    itemsPerPage: number;
    onFilterChange: (key: keyof Filters, value: string, tab: string) => void;
    onPageChange: (page: number) => void;
}

export default function PropertiesView({
    properties,
    filters,
    currentPage,
    itemsPerPage,
    onFilterChange,
    onPageChange
}: PropertiesViewProps) {
    const [plot, setPlot] = useState<PlotNameSpace.IAllPurchasedPlot[]>([]);
    const [landUse, setLandUse] = useState<string[]>([]);
    const [preference, setPreference] = useState<string[]>([]);

    const [density, setDensity] = useState<string[]>([]);

    const {
        data,
        isLoading: isLoadingPlot,
        isError: isErrorPlot,
        isFetching: isFetchPlot
    } = useGetAllPlotsQuery({ districtId: filters.district  === 'All' ? '' : filters.district });

    const { _data: phasesData } = useGetAllPhases();
    const { _data: districtData } = useGetAllDistricts(filters.phase === 'All' ? '' : filters.phase);

    // Fixed useEffect
    useEffect(() => {
        if (isLoadingPlot) {
            setPlot([]);
        } else if (data?.data?.edges) {
            setPlot(data.data.edges as PlotNameSpace.IAllPurchasedPlot[]);
        }
    }, [isLoadingPlot, data]); // Added data to dependencies

    const getFilteredProperties = () => {
        // Initialize with empty array if plot is undefined
        let filtered = plot || [];

        if (filters.landUse && filters.landUse !== 'All') {
            filtered = filtered.filter((p) => p.landUse === filters.landUse);
        }
        if (filters.density && filters.density !== 'All') {
            filtered = filtered.filter((p) => p.density === filters.density);
        }
        if (filters.preference && filters.preference !== 'All') {
            filtered = filtered.filter((p) => p.preference === filters.preference);
        }

        return filtered;
    };

    const filteredProperties = getFilteredProperties();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProperties = filteredProperties.slice(startIndex, startIndex + itemsPerPage);
    const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

    // const handlePhasechange = (value) => {
    //     onFilterChange('phase', value, 'Properties');
    //     setPhase(value)
    // };

    // Combined loading state
    const isLoading = isLoadingPlot || isFetchPlot;

    const handleDistrictChange = (value: string) => {
        onFilterChange('district', value, 'Properties');
        const distrctData = districtData.find((item) => item.id === value);
        if (distrctData) {
            setLandUse(distrctData.landUse || []);
            setPreference(distrctData.landPreference || []);
            setDensity(distrctData.density || []);
        }
    };

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex gap-4 items-center">
                <div className="w-full">
                    <label>Phase</label>
                    <FilterDropdown
                        value={filters.phase}
                        options={handlePhaseSelectMapping(phasesData)}
                        placeholder="All"
                        onChange={(value) => onFilterChange('phase', value, 'Properties')}
                        isFilterOptionsString={false}
                    />
                </div>

                <div className="w-full">
                    <label>District</label>
                    <FilterDropdown
                        value={filters.district as string}
                        options={handleDistrictSelectMapping(districtData) as any}
                        placeholder="All"
                        onChange={(value) => handleDistrictChange(value)}
                        isFilterOptionsString={false}
                    />
                </div>
                <div className="w-full">
                    <label>Property Type</label>
                    <FilterDropdown
                        value={filters.landUse}
                        options={landUse}
                        placeholder="All"
                        onChange={(value) => onFilterChange('landUse', value, 'Properties')}
                    />
                </div>

                <div className="w-full">
                    <label>Density</label>
                    <FilterDropdown
                        value={filters.density}
                        options={density}
                        placeholder="All"
                        onChange={(value) => onFilterChange('density', value, 'Properties')}
                    />
                </div>

                <div className="w-full">
                    <label>Amenities</label>
                    <FilterDropdown
                        value={filters.preference}
                        options={preference}
                        placeholder="All"
                        onChange={(value) => onFilterChange('preference', value, 'Properties')}
                    />
                </div>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {isLoading ? (
                    // Show multiple loading skeletons instead of just one spinner
                    Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
                    ))
                ) : isErrorPlot ? (
                    <div className="col-span-full text-center text-red-500 py-8">
                        Error loading properties. Please try again.
                    </div>
                ) : filteredProperties.length === 0 ? (
                    <div className="col-span-full text-center text-gray-500 py-8">
                        No properties found matching your filters.
                    </div>
                ) : (
                    paginatedProperties.map((plot, i) => <PropertyCard key={i} property={plot} />)
                )}
            </div>

            {/* Only show pagination and results info if we have data */}
            {!isLoading && filteredProperties.length > 0 && (
                <>
                    {/* Results Info */}
                    <div className="text-sm text-gray-600">
                        Showing {Math.min(startIndex + 1, filteredProperties.length)} to{' '}
                        {Math.min(startIndex + itemsPerPage, filteredProperties.length)} of {filteredProperties.length}{' '}
                        result
                        {filteredProperties.length !== 1 ? 's' : ''}
                    </div>

                    {/* Pagination */}
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
                </>
            )}
        </div>
    );
}

const handlePhaseSelectMapping = (data: Phase[]) => {
    return data.map((phase) => ({
        title: phase.title,
        id: phase.id
    }));
};

const handleDistrictSelectMapping = (data: PlotNameSpace.IDistrict[]) => {
    return data.map((district) => ({
        title: district.name,
        id: district.id
    }));
};
