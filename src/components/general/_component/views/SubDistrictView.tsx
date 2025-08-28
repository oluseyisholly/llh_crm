'use client';

import FilterDropdown from '../FilterDropdown';
import SubDistrictCard from '../cards/subDistrictCard';
import { Filters, SubDistrictViewProps } from '../types/property';
import BackButton from '../../backbutton';
import { useState } from 'react';
import { useAppSelector } from '@llh/redux/store';
import { useGetAllSubDistrictsQuery } from '@llh/services/plot';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';

export default function SubDistrictView({ properties, slug }: SubDistrictViewProps) {
    console.log({ slug });
    console.log({ properties });
    const getFilteredProperties = () => {
        let filtered = properties?.filter((p) => p.district === slug) as PlotNameSpace.ISubDistrict[];

        if (filters.landUse) {
            filtered = filtered.filter((p) => p.landUse === filters.landUse);
        }
        if (filters.density) {
            filtered = filtered.filter((p) => p.density === filters.density);
        }
        if (filters.preference) {
            filtered = filtered.filter((p) => p.landPreference === filters.preference);
        }

        return filtered;
    };
    const [filters, setFilters] = useState<Filters>({
        phase: '',
        district: '',
        landUse: '',
        density: '',
        preference: ''
    });
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 6;
    const onFilterChange = (key: keyof Filters, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setCurrentPage(1); // Reset to first page when filters change
    };
    const filteredProperties = getFilteredProperties();
    console.log({ filteredProperties });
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
                <FilterDropdown
                    value={filters.landUse}
                    options={['Office', 'Residential', 'Hotel', 'Retail', 'Townhouses']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('landUse', value)}
                />
                <FilterDropdown
                    value={filters.density}
                    options={['High', 'Medium', 'Low']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('density', value)}
                />
                <FilterDropdown
                    value={filters.preference}
                    options={['Standard', 'Lagoon View', 'Park View', 'Waterfront']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('preference', value)}
                />
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedProperties.map((property) => (
                    <SubDistrictCard key={property.id} slug={slug} property={property} />
                ))}
            </div>
        </div>
    );
}
