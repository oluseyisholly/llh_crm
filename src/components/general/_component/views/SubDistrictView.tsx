'use client';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { useEffect, useState } from 'react';
import BackButton from '../../backbutton';
import FilterDropdown from '../FilterDropdown';
import SubDistrictCard from '../cards/subDistrictCard';
import { Filters, SubDistrictViewProps } from '../types/property';

export default function SubDistrictView({ properties, isLoading, slug }: SubDistrictViewProps) {
    // console.log({ slug });
    // console.log({ properties });
    const [subdistrict, setSubDistrict] = useState<PlotNameSpace.ISubDistrict[]>([]);
    // Fixed useEffect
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
    // console.log({ filteredProperties });
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProperties = filteredProperties.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="space-y-6">
            {/* Back Button and Title */}
            <div className="flex items-center space-x-4">
                <BackButton isArrow={true} title={slug} isBadge={false} />
            </div>

            {/* Filters */}
            <div className="flex gap-7 items-center">
                <div className="w-full">
                    <label>Land Use</label>
                    <FilterDropdown
                        value={filters.landUse}
                        options={['All', 'Office', 'Residential', 'Hotel', 'Retail', 'Townhouses']}
                        placeholder="All"
                        onChange={(value) => onFilterChange('landUse', value)}
                    />
                </div>
                <div className="w-full">
                    <label>Density</label>
                    <FilterDropdown
                        value={filters.density}
                        options={['All', 'High', 'Medium', 'Low']}
                        placeholder="All"
                        onChange={(value) => onFilterChange('density', value)}
                    />
                </div>
                <div className="w-full">
                    <label>Preference</label>
                    <FilterDropdown
                        value={filters.preference}
                        options={['All', 'Standard', 'Lagoon View', 'Park View', 'Waterfront']}
                        placeholder="All"
                        onChange={(value) => onFilterChange('preference', value)}
                    />
                </div>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {isLoading // Show multiple loading skeletons instead of just one spinner
                    ? Array.from({ length: 4 }).map((_, index) => (
                          <div key={index} className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
                      ))
                    : paginatedProperties.map((property) => (
                          <SubDistrictCard key={property.id} slug={slug} property={property} />
                      ))}
            </div>
        </div>
    );
}
